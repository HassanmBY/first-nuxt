<template>
    <h2>Nos produits</h2>
    <ul class="listing">
        <li v-for="(product, key) in productsStore.products">
            <NuxtLink :to="`/products/${key}`">{{ product }}</NuxtLink>
        </li>

    </ul>

    <h2>Add a product:</h2>
    <form @submit.prevent="handleAddProduct">
        <input type="text" v-model="productName">
        <button>Add product</button>
    </form>
</template>

<script setup>
import { useProductsStore } from '~/stores/products';

const productName = ref('');
const productsStore = useProductsStore();


function handleAddProduct(){
    productsStore.addProduct(productName.value);
    productName.value = '';
}
</script>