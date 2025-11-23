module.exports = function (data) {
    return {
        content: [
            { text: 'Legal Contract (V1)', style: 'header' },
            { text: `This contract is made between ${data.client.name} and the Company.`, margin: [0, 20, 0, 10] },
            { text: `Address: ${data.client.address.city}`, margin: [0, 0, 0, 10] },
            { text: `Date: ${data.date}`, margin: [0, 0, 0, 20] },
            { text: 'Terms and conditions apply.', italics: true }
        ],
        styles: {
            header: {
                fontSize: 18,
                bold: true,
                alignment: 'center'
            }
        }
    };
};
