// Couche de données : Supabase si configuré, sinon plats d'exemple.
(function(){
  const cfg = window.MENU_CONFIG || {};
  const live = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
  const sb = live ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;

  const DEMO = {
    restaurant:{id:"demo",slug:"demo",name:"Café Démo",tagline:"Notre carte, en 3D sur votre table",currency:"DT"},
    dishes:[
      {id:"d0",name:"Brochettes mixtes",category:"Grillades",description:"Bœuf, poivrons, oignons et légumes grillés, servies sur assiette.",price:22,model_url:"brochettes.glb",poster_url:null,scale:0.00249,available:true,position:0},
      {id:"d1",name:"Burger maison",category:"Plats",description:"Bœuf, cheddar, salade, tomate, pain brioché.",price:18.5,model_url:"burger.glb",poster_url:null,scale:1,available:true,position:1},
      {id:"d2",name:"Gâteau chocolat",category:"Desserts",description:"Ganache, crème légère et cerises.",price:9,model_url:"cake.glb",poster_url:null,scale:1,available:true,position:2}
    ]
  };

  function money(v, cur){
    if (v === null || v === undefined || v === "") return "";
    const n = Number(v);
    const s = n.toLocaleString("fr-FR",{minimumFractionDigits:3,maximumFractionDigits:3});
    return s + " " + (cur || "DT");
  }
  function esc(s){return String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function slugify(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)}

  async function getRestaurant(slug){
    if (!live) return DEMO.restaurant;
    const {data,error} = await sb.from("restaurants").select("*").eq("slug",slug).maybeSingle();
    if (error) throw error; return data;
  }
  async function listDishes(rid, all){
    if (!live) return DEMO.dishes;
    let q = sb.from("dishes").select("*").eq("restaurant_id",rid).order("position").order("created_at");
    if (!all) q = q.eq("available",true);
    const {data,error} = await q; if (error) throw error; return data || [];
  }

  window.MenuData = {live, sb, cfg, DEMO, money, esc, slugify, getRestaurant, listDishes};
})();
