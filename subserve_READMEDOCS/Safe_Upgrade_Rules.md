Upgrade-Safe Rules (memorise these)

✅ Extend models
✅ Add new menus
✅ Add reports
✅ Add server actions

❌ Modify core JS
❌ Edit base XML
❌ Change existing fields
❌ Touch enterprise paths





find and read the files
=> find . -type f -exec sh -c 'echo "File: {}"; cat "{}"' \
openning odoo shell
=> ./odoo-bin shell -c odoo.config

reading log file odoo
=> tail -n 100 odoo.log

initialization of oddoo
./odoo-bin -c odoo.conf -i base -d subserve

./odoo-bin -c odoo.conf -u subserve_compliance -d subserve

updating a module
./odoo-bin -c odoo.conf -u subserve_pos -d subserve 

running odoo command
./odoo-bin -c odoo.conf

already in use port
sudo lsof -i:8069
sudo kill -9 PID

Printing slip and Opening Drawer

khetha@khetha-ThinkStation-P520:~/projects/subserve-tools/subserve-odoo$ printf "================================\n  SUBSERVE RETAIL TEST PRINT\n================================\n\nPrinter Connected Successfully!\n\n\n\n\n" | lp -d POS80 -o raw
bash: !\n\n\n\n\n: event not found
khetha@khetha-ThinkStation-P520:~/projects/subserve-tools/subserve-odoo$ printf "\x1b\x70\x00\x19\xfa" | lp -d POS80 -o raw
request id is POS80-2 (0 file(s))
khetha@khetha-ThinkStation-P520:~/projects/subserve-tools/subserve-odoo$ printf "\x1b\x70\x00\x19\xfa" | lp -d POS80 -o raw
request id is POS80-3 (0 file(s))
khetha@khetha-ThinkStation-P520:~/projects/subserve-tools/subserve-odoo$ printf '\x1b\x40================================\n  SUBSERVE RETAIL TEST PRINT\n================================\n\nPrinter Connected Successfully!\n\n\n\n\x1d\x56\x41\x00' | lp -d POS80 -o raw
request id is POS80-4 (0 file(s))
khetha@khetha-ThinkStation-P520:~/projects/subserve-tools/subserve-odoo$ printf '\x1b\x40================================\n  SLIP TESTING\n================================\n\nWelcome VUVU!\n\n\n\n\x1d\x56\x41\x00' | lp -d POS80 -o raw
request id is POS80-5 (0 file(s))


 clear last open pos
 step 1. ./odoo-bin shell -c odoo.conf -d subserve

 step 2. sessions = env['pos.session'].search([('state', '=', 'opening_control')])
for s in sessions:
    print(f"Deleting corrupt opening session ID: {s.id}")
    s.unlink()

env.cr.commit()

open at
http:\localhost:8069


run odoo in debbug mode
 ./odoo-bin -c odoo.conf --workers=0


cancel -a POS-80
cupsenable POS-80
cupsaccept POS-80

