import { Products } from "@/app/types";
import axios from "axios";



const api = {
  url: 'https://shop.programutvecklare.com',
  consumerKey: process.env.CONSUMER_KEY,
  consumerSecret: process.env.CONSUMER_SECRET,
  version: 'wc/v3'
};

const apiAuthRequest =  axios.create({
    baseURL: api.url,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${btoa(`${api.consumerKey}:${api.consumerSecret}`)}`
    },
  });

export async function getProducts(){
    let result: Array<Products> = [];
    let page = 1;
    let totalPages = 1;
    // API:et ger bara 10 produkter åt gången om man inte hämtar sida för sida
    do {
        const response = await apiAuthRequest.get(`/wp-json/wc/v3/products`, {
            params: { per_page: 100, page, status: 'publish' }
        });
        if(response.status != 200){
            throw new Error('Oops something went wrong');
        }
        result = result.concat(response.data);
        totalPages = Number(response.headers['x-wp-totalpages']) || 1;
        page++;
    } while (page <= totalPages);
    return result
}

export async function getProduct(id: string){
    if(!/^\d+$/.test(id)) return null;
    try {
        const response = await apiAuthRequest.get(`/wp-json/wc/v3/products/${id}`);
        const product: Products = response.data;
        return product.status === 'publish' ? product : null;
    } catch (error) {
        if(axios.isAxiosError(error) && error.response?.status === 404) return null;
        throw error;
    }
}

// Gör om HTML och HTML-koder från WooCommerce till vanlig text
export function cleanText(html: string){
    const codes: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', euro: '€' };
    return html
        .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')
        .replace(/<br\s*\/?>|<\/(p|li)>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
        .replace(/&(\w+);/g, (match, name) => codes[name] ?? match)
        .trim();
}

// Priset med butikens egen valutasymbol (finns i price_html)
export function formatPrice(product: Products){
    if(!product.price) return 'Pris saknas';
    const symbol = product.price_html?.match(/currencySymbol">([^<]+)</)?.[1] ?? '';
    return `${product.price} ${cleanText(symbol)}`.trim();
}