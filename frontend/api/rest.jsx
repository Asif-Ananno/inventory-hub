import API from "./axiosConfig";
import { SUPPLIERS, CATEGORIES, LOCATIONS, PRODUCTS , VARIANT_BATCH, PURCHASE_PRODUCT} from "./endpoints";

export const fetch_suppliers = async(params={})=>{
    try {
        const response = await API.get(SUPPLIERS,{
            params:{
                page: params.page ?? 1,
                per_page: params.per_page ?? 5,
                search: params.search ?? "",
                location: params.location ?? "", 
            },
        });
        console.log("Response from fetch suppliers: ", response )
        return response.data;
        
    } catch (error) {
        console.error("Error fetching suppliers:", error);
        throw error;       
    }
};

export const create_suppliers = async(data) => {
    try {
        const response = await API.post(SUPPLIERS,data);
        return response.data;
    } catch (error) {
        console.error("Error creating supplier",error);
        throw error;       
    }
};

export const edit_suppliers = async(id,data) => {
    try {
        const response = await API.put(`${SUPPLIERS}${id}`,data);
        return response.data
        
    } catch (error) {
        console.error("Error editing supplier",error);
        throw error
        
    }
};

export const delete_suppliers = async(id) => {
    try {
        const response = await API.delete(`${SUPPLIERS}${id}`);
        return response.data
        
    } catch (error) {
        console.error("Error deleting supplier",error);
        throw error
        
    }
};


export const fetch_categories = async(params={})=>{
    try {
        const response = await API.get(CATEGORIES,{
            params:{
                page: params.page ?? 1,
                per_page: params.per_page ?? 5,
                search: params.search ?? "",
                parent: params.parent ?? "",
            },
        });
        console.log("Response from fetch categories: ", response )
        return response.data;
        
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;       
    }
};

export const create_categories = async(data) => {
    try {
        const response = await API.post(CATEGORIES,data);
        return response.data;
    } catch (error) {
        console.error("Error creating Category",error);
        throw error;       
    }
};

export const edit_categories = async(id,data) => {
    try {
        const response = await API.put(`${CATEGORIES}${id}`,data);
        return response.data
        
    } catch (error) {
        console.error("Error editing category",error);
        throw error
        
    }
};
export const delete_categories = async(id) => {
    try {
        const response = await API.delete(`${CATEGORIES}${id}`);
        return response.data
        
    } catch (error) {
        console.error("Error deleting Category",error);
        throw error
        
    }
};

export const fetch_locations = async(params={})=>{
    try {
        const response = await API.get(LOCATIONS,{
            params:{
                page: params.page ?? 1,
                per_page: params.per_page ?? 5,
                search: params.search ?? "",
                type: params.type ?? "", 
                address: params.address ?? "", 
            },
        });
        console.log("Response from fetch locations: ", response )
        return response.data;
        
    } catch (error) {
        console.error("Error fetching locations:", error);
        throw error;       
    }
};

export const create_locations = async(data) => {
    try {
        const response = await API.post(LOCATIONS,data);
        return response.data;
    } catch (error) {
        console.error("Error creating locations",error);
        throw error;       
    }
};

export const edit_locations = async(id,data) => {
    try {
        const response = await API.put(`${LOCATIONS}${id}`,data);
        return response.data
        
    } catch (error) {
        console.error("Error editing location",error);
        throw error
        
    }
};

export const delete_locations = async(id) => {
    try {
        const response = await API.delete(`${LOCATIONS}${id}`);
        return response.data
        
    } catch (error) {
        console.error("Error deleting location",error);
        throw error
        
    }
};

export const fetch_products = async(params={})=>{
    try {
        const response = await API.get(PRODUCTS,{
            params:{
                page: params.page ?? 1,
                per_page: params.per_page ?? 5,
                search: params.search ?? "",
                category_id: params.category_id ?? "", 
                // address: params.address ?? "", 
            },
        });
        console.log("Response from fetch products: ", response )
        return response.data;
        
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;       
    }
};

export const create_products = async(data) => {
    try {
        const response = await API.post(PRODUCTS,data);
        return response.data;
    } catch (error) {
        console.error("Error creating products",error);
        throw error;       
    }
};

export const edit_products = async(id,data) => {
    try {
        const response = await API.put(`${PRODUCTS}${id}`,data);
        return response.data
        
    } catch (error) {
        console.error("Error editing products",error);
        throw error
        
    }
};

export const purchase_product = async(data) => {
    try {
        const response = await API.post(PURCHASE_PRODUCT,data);
        return response.data;
    } catch (error) {
        console.error("Error creating variant/batch",error);
        throw error;       
    }
};



