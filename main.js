function getFetch(userInput){

    let inputVal = document.getElementById("barcode").value 

    // if (inputVal.length !== 13) {
    //     alert(`Please ensure that barcode is 13 characters`)
    //     return;
    // }
    const url =  `https://world.openfoodfacts.net/api/v2/product/${inputVal}.json`

    fetch(url)
        .then(res => res.json()) // use JSON data
        .then(data => {
            console.log(data)
            if (data.status ===1) {
                // call additional stuff 
            const item = new ProductInfo(data.product)
            item.showInfo()
            }else if(data.status === 0) {
                alert(`Product ${inputVal} not found.Please try another.`)
            }
        })
        .catch(err => {
            console.log(`error ${err}`)
        });

    
}


class ProductInfo {
    constructor(productData) { // I am passing in data.product 
        this.name = productData.product__name
        this.ingredient = productData.ingredients
        this.image = productData.images_url 
    }

    showInfo() {
        document.getElementById('product-img').src = this.image 
        document.getElementById("product-name").innerText = this.name 
    }


}
