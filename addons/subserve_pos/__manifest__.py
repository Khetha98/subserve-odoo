{
    'name': 'POS Custom Hardware Bridge Integration',
    'version': '1.0',
    'category': 'Point of Sale',
    'depends': ['point_of_sale'],
    'assets': {
        'point_of_sale._assets_pos': [
            'subserve_pos/static/src/js/print_override.js',
        ],
    },
    'installable': True,
    'license': 'LGPL-3',
}