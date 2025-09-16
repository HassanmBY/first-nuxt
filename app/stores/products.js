export const useProductsStore = defineStore("products", {
    state: () => ({
        products: ["pommes", "poires", "bananes", "ananas", "kiwi"]
    }),
    getters: {
        productsCount: state => state.products.length,
        singleProduct: state => id => state.products[id],
    },
    actions: {
        addProduct(product)  {
            this.products.push(product)
        }
    }
})