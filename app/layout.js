import './style.css';
import {name,site,description} from './store';
export const metadata={metadataBase:new URL(site),title:name,description,alternates:{canonical:'/'},robots:{index:true,follow:true},openGraph:{title:name,description,url:site+'/',siteName:name,locale:'ja_JP',type:'website',images:[{url:'/hero.jpg',width:1440,height:1080,alt:'やまのや 天満橋店の握り鮨'}]},verification:{google:'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM'},twitter:{card:'summary_large_image',title:name,description,images:['/hero.jpg']}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}
