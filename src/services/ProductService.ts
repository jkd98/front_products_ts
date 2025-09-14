import { safeParse } from "valibot";
import { DraftProductSchema, ProductSchema, ProductsSchema, type TProduct } from "../types"
import axios from "axios";

type TProductData = {
    [k: string]: FormDataEntryValue;
}

export async function addProduct(data: TProductData) {
    try {
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: Number(data.price)
        });

        if (result.success) {
            //console.log(result);
            const url = `${import.meta.env.VITE_API_URL}/api/products`;
            await axios.post(url, { name: result.output.name, price: result.output.price });
        } else {
            throw new Error('Datos no válidos');
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getAllProducts() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const { data } = await axios.get(url);
        const result = safeParse(ProductsSchema, data.data)
        if (result.success) {
            return result.output
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProductById(id: TProduct['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const { data } = await axios.get(url);
        const result = safeParse(ProductSchema, data.data)
        if (result.success) {
            return result.output
        }
    } catch (error) {
        console.log(error)
    }

}

export async function editProduct(data: TProductData, id: TProduct['id']) {
    try {
        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: Number(data.price),
            availability: data.availability.toString().toLowerCase() === 'true' ? true : false
        });
        //console.log(result)
        if (result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
            const { data } = await axios.put(url, result.output);
            //console.log(data)
        }
    } catch (error) {
        console.log(error)
    }
}

export async function deleteProduct(id: TProduct['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        await axios.delete(url);
    } catch (error) {
        console.log(error)
    }
}

export async function changeAvailability(id: TProduct['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        await axios.patch(url);
    } catch (error) {
        console.log(error);
    }
}