import Product,{prodMeta} from '../../../../../components/Product'
// Scheda prodotto: UVCAT
export async function generateMetadata({params}){const {lang}=await params;return prodMeta(lang,'uvcat')}
export default async function Page({params}){const {lang}=await params;return <Product lang={lang} slug="uvcat"/>}
