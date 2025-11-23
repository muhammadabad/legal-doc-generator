module.exports = function (data) {
    return {
        content: [
            { text: 'Service Agreement (V2)', style: 'header' },
            {
                style: 'section',
                columns: [
                    { width: 'auto', text: 'Client Name:', bold: true },
                    { width: '*', text: data.client.name, margin: [10, 0, 0, 0] }
                ]
            },
            {
                style: 'section',
                columns: [
                    { width: 'auto', text: 'Location:', bold: true },
                    { width: '*', text: data.client.address.city, margin: [10, 0, 0, 0] }
                ]
            },
            { text: 'Terms of Service', style: 'subheader' },
            { text: `This agreement is binding and effective as of ${data.date}.`, margin: [0, 0, 0, 10] },
            { text: 'Version 2 includes enhanced clauses for mutual protection.', margin: [0, 0, 0, 20] },
            { text: '© 2023 Legal Corp.', style: 'footer' }
        ],
        styles: {
            header: {
                fontSize: 22,
                bold: true,
                alignment: 'center',
                margin: [0, 0, 0, 30]
            },
            subheader: {
                fontSize: 16,
                bold: true,
                margin: [0, 20, 0, 10],
                fillColor: '#f0f0f0'
            },
            section: {
                margin: [0, 0, 0, 10]
            },
            footer: {
                fontSize: 10,
                italics: true,
                alignment: 'center',
                margin: [0, 50, 0, 0]
            }
        }
    };
};
