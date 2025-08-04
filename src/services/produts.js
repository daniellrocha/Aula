const productType = {
    version: "digital",
    tax: "x1",
};


async function getFullName(codeID, productName) {

    console.log("produto: " + codeID + "--" + productName);
    await doBreakline();
    
}

async function doBreakline() {
    console.log("\n");
    
}
async function doBreakline() {
    console.log("\n")
    
}

async function getProductLabel(productName) {

    console.log("Product "+ productName);
    
}

module.exports = {
    getFullName,
    getProductLabel,
    productType,
};