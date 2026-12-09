import { patch } from "@web/core/utils/patch";
import { ReceiptScreen } from "@point_of_sale/app/screens/receipt_screen/receipt_screen";

patch(ReceiptScreen.prototype, {
    async print() {
        console.log("--> Custom POS Print Intercepted!");

        const order = this.currentOrder || this.pos.get_order();
        
        if (!order) {
            console.warn("No active order found to print.");
            return super.print();
        }

        // Extract order lines safely
        const lines = order.lines || (order.get_orderlines ? order.get_orderlines() : []);
        
        const payload = {
            cashier: this.pos.get_cashier?.()?.name || this.pos.cashier?.name || "Administrator",
            total: typeof order.get_total_with_tax === "function" ? order.get_total_with_tax() : (order.price_with_tax || 0),
            items: lines.map(line => {
                const product = line.get_product ? line.get_product() : line.product;
                const price = line.get_display_price ? line.get_display_price() : line.price;
                return {
                    name: product?.display_name || product?.name || "Item",
                    price: price || 0
                };
            })
        };

        console.log("Sending payload to C# Hardware Bridge:", payload);

        try {
            const response = await fetch("http://localhost:5050/api/printer/print", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                console.log("Print job sent to .NET bridge successfully! Bypassing browser dialog.");
                // Prevent standard window.print() browser popup
                return;
            } else {
                console.warn("Hardware bridge returned non-OK status.");
            }
        } catch (err) {
            console.error("Failed to reach .NET Hardware Bridge at http://localhost:5050:", err);
        }

        // Fallback to standard Odoo/browser print if API request fails
        await super.print();
    }
});