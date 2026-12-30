import Product,{prodMeta} from '../../../../../components/Product'
// Scheda prodotto: UVCAT MINI
export async function generateMetadata({params}){const {lang}=await params;return prodMeta(lang,'uvcat-mini')}
export default async function Page({params}){const {lang}=await params;return <Product lang={lang} slug="uvcat-mini"/>}
