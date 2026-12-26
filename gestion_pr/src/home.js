import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "./home.css"       // l CSS dyalk (beddel smiya ila kant mkhtalfa)
  // zyada sghira

export default function Home(){
    let[Pcs,setPcs]=useState([])
    let[Pcportable,setPcportable]=useState([])
    let[clavier,setclavier]=useState([])
    let[souris,setsouris]=useState([])
    let[ecran,setecran]=useState([])
    let[loading,setloadig]=useState(true)
    let[error,seterror]=useState()
    let[panier,setpanier]=useState([])
    // const navigate= useNavigate()
    
    let Ajouter=(article)=>{
        setpanier([...panier,article])
    }
    let Suprimer=(index)=>{
        
           setpanier(panier.filter((a,i)=>i !==index))
        

    }




    useEffect(()=>{
        Promise.all([
            fetch("http://127.0.0.1:8000/api/Retour").then((res)=>{
                if(!res.ok){
                    throw new Error ("ereur api Pcs")
                }else{
                    return res.json()
                }
            }),
            fetch("http://127.0.0.1:8000/api/PcPortable").then((res)=>{
                if(!res.ok){
                    throw new Error ("ereur api Pcportable")
                }else{
                    return res.json()
                }
            }),
            fetch("http://127.0.0.1:8000/api/clavier").then((res)=>{
                if(!res.ok){
                   throw new Error ("Ereur api clavier")
                }else{
                    return res.json()
                }
            }),
            fetch("http://127.0.0.1:8000/api/ecran").then((res)=>{
                if(!res.ok){
                    throw new Error ("Ereur api ecran")
                }else{
                    return res.json()
                }
            }),
            fetch("http://127.0.0.1:8000/api/souri").then((res)=>{
                if(!res.ok){
                    throw new Error ("Ereur api souris")
                }else{
                    return res.json()
                }
            })
        ])
        .then(([dataPcs, dataPcportable, dataclavier, dataecran, datasouris]) => {
            setPcs(dataPcs);
            setPcportable(dataPcportable);
            setclavier(dataclavier);
            setecran(dataecran);
            setsouris(datasouris);
            setloadig(false);
        })
        .catch((error)=>{
            seterror(error.message)
            setloadig(false)
        })
    },[])

    if(loading)return <div className="shop" data-theme="dark"><div className="state-box">Loading...</div></div>
    if(error) return <div className="shop" data-theme="dark"><div className="state-box">{error}</div></div>

    return (
    <div className="shop" data-theme="dark">
        <input type="checkbox" id="voir-panier" className="panier-check" />

        <header className="topbar">
            <a href="#" className="logo"><span className="logo-dot"></span>Ma Boutique</a>
            <nav>
                <a href="#boutique">Boutique</a>
            </nav>
            <div className="top-actions">
                <label htmlFor="voir-panier" className="icon-btn" aria-label="Panier">
                    🛒
                    {panier.length > 0 && <span className="cart-badge">{panier.length}</span>}
                </label>
            </div>
        </header>

        <section className="hero">
            <div className="hero-sky"><div className="hero-sun"></div></div>
            <div className="hero-content">
                <span className="hero-kicker">PC & accessoires</span>
                <h1>
                    <span>Trouvez</span>
                    <span className="hot">votre PC</span>
                    <span>idéal</span>
                </h1>
                <div className="hero-btns">
                    <a href="#boutique" className="btn-primary">Voir la boutique</a>
                </div>
                <div className="hero-stats">
                    <div><b>{Pcs.length}</b><span>PC bureau</span></div>
                    <div><b>{Pcportable.length}</b><span>Portables</span></div>
                    <div><b>{clavier.length + souris.length + ecran.length}</b><span>Accessoires</span></div>
                </div>
            </div>
        </section>

        <div className="ticker">
            <div className="ticker-track">
                <span>PC bureau</span><span>PC portables</span><span>Écrans</span><span>Claviers</span><span>Souris</span>
                <span>PC bureau</span><span>PC portables</span><span>Écrans</span><span>Claviers</span><span>Souris</span>
            </div>
        </div>

        <span id="f-fixe" className="cible"></span>
        <span id="f-portable" className="cible"></span>
        <span id="f-clavier" className="cible"></span>
        <span id="f-souris" className="cible"></span>
        <span id="f-ecran" className="cible"></span>

        <div className="toolbar" id="boutique">
            <div className="section-head">
                <h2>La <em>boutique</em></h2>
            </div>
            <div className="chips cats">
                <a href="#boutique" className="chip tout">Tout</a>
                <a href="#f-fixe" className="chip" data-cat="fixe">PC bureau</a>
                <a href="#f-portable" className="chip" data-cat="portable">PC portable</a>
                <a href="#f-clavier" className="chip" data-cat="clavier">Claviers</a>
                <a href="#f-souris" className="chip" data-cat="souris">Souris</a>
                <a href="#f-ecran" className="chip" data-cat="ecran">Écrans</a>
            </div>
        </div>

        <main className="grid">
            {Pcs.map((s) => (
                <article key={`pc-${s.id}`} className="product" data-cat="fixe">
                    <div className="product-media">
                        <img src={`http://127.0.0.1:8000/storage/${s.photo}`} alt={s.NOM} />
                    </div>
                    <div className="product-body">
                        <span className="cat-tag">{s.type}</span>
                        <h2>{s.NOM}</h2>
                        <ul className="specs">
                            <li><b>CPU</b><span>{s.CPU}</span></li>
                            <li><b>GPU</b><span>{s.GPU}</span></li>
                            <li><b>RAM</b><span>{s.RAM}</span></li>
                            <li><b>Stockage</b><span>{s.Stockage}</span></li>
                            <li><b>Carte mère</b><span>{s.Carte_mere}</span></li>
                            <li><b>PSU</b><span>{s.PSU}</span></li>
                            <li><b>Status</b><span>{s.status}</span></li>
                        </ul>
                        <div className="product-foot">
                            <p className="price">{s.Price}<small>DH</small></p>
                            <button className="add-btn" onClick={()=>Ajouter(s)}>Ajouter</button>
                        </div>
                    </div>
                </article>
            ))}

            {Pcportable.map((s)=>(
                <article key={`portable-${s.id}`} className="product" data-cat="portable">
                    <div className="product-media">
                        <img src={`http://127.0.0.1:8000/storage/${s.photo}`} alt={s.NOM} />
                    </div>
                    <div className="product-body">
                        <span className="cat-tag">{s.type}</span>
                        <h2>{s.NOM}</h2>
                        <ul className="specs">
                            <li><b>CPU</b><span>{s.CPU}</span></li>
                            <li><b>GPU</b><span>{s.GPU}</span></li>
                            <li><b>RAM</b><span>{s.RAM}</span></li>
                            <li><b>Stockage</b><span>{s.Stockage}</span></li>
                            <li><b>Écran</b><span>{s.Ecran}</span></li>
                            <li><b>Batterie</b><span>{s.Battrie}</span></li>
                            <li><b>Status</b><span>{s.status}</span></li>
                        </ul>
                        <div className="product-foot">
                            <p className="price">{s.Price}<small>DH</small></p>
                            <button className="add-btn" onClick={()=>Ajouter(s)}>Ajouter</button>
                        </div>
                    </div>
                </article>
            ))}

            {clavier.map((s)=>(
                <article key={`clavier-${s.id}`} className="product" data-cat="clavier">
                    <div className="product-media">
                        <img src={`http://127.0.0.1:8000/storage/${s.photo}`} alt={s.nom} />
                    </div>
                    <div className="product-body">
                        <span className="cat-tag">{s.type}</span>
                        <h2>{s.nom}</h2>
                        <ul className="specs">
                            <li><b>Description</b><span>{s.description}</span></li>
                            <li><b>Status</b><span>{s.status}</span></li>
                        </ul>
                        <div className="product-foot">
                            <p className="price">{s.price}<small>DH</small></p>
                            <button className="add-btn" onClick={()=>Ajouter(s)}>Ajouter</button>
                        </div>
                    </div>
                </article>
            ))}

            {souris.map((s)=>(
                <article key={`souris-${s.id}`} className="product" data-cat="souris">
                    <div className="product-media">
                        <img src={`http://127.0.0.1:8000/storage/${s.photo}`} alt={s.nom} />
                    </div>
                    <div className="product-body">
                        <span className="cat-tag">{s.type}</span>
                        <h2>{s.nom}</h2>
                        <ul className="specs">
                            <li><b>Description</b><span>{s.description}</span></li>
                            <li><b>Status</b><span>{s.status}</span></li>
                        </ul>
                        <div className="product-foot">
                            <p className="price">{s.price}<small>DH</small></p>
                            <button className="add-btn" onClick={()=>Ajouter(s)}>Ajouter</button>
                        </div>
                    </div>
                </article>
            ))}

            {ecran.map((s)=>(
                <article key={`ecran-${s.id}`} className="product" data-cat="ecran">
                    <div className="product-media">
                        <img src={`http://127.0.0.1:8000/storage/${s.photo}`} alt={s.nom} />
                    </div>
                    <div className="product-body">
                        <span className="cat-tag">{s.type}</span>
                        <h2>{s.nom}</h2>
                        <ul className="specs">
                            <li><b>Description</b><span>{s.description}</span></li>
                            <li><b>Status</b><span>{s.status}</span></li>
                        </ul>
                        <div className="product-foot">
                            <p className="price">{s.price}<small>DH</small></p>
                            <button className="add-btn" onClick={()=>Ajouter(s)}>Ajouter</button>
                        </div>
                    </div>
                </article>
            ))}
        </main>

        <footer className="footer">© Ma Boutique</footer>

        <label htmlFor="voir-panier" className="overlay"></label>

        <aside className="drawer">
            <div className="drawer-head">
                <h3>Mon panier</h3>
                <label htmlFor="voir-panier" className="fermer">✕</label>
            </div>
            <div className="drawer-body">
                {panier.length === 0 && <p className="empty">Votre panier est vide</p>}
                {panier.map((a,index)=>(
                    <div key={index} className="cart-row">
                        <img src={`http://127.0.0.1:8000/storage/${a.photo}`} alt="" />
                        <div className="cart-info">
                            <strong>{a.NOM ?? a.nom}</strong>
                            <span>{a.Price ?? a.price} DH</span>
                        </div>
                        <button className="clear-btn" onClick={()=>Suprimer(index)}>anuller</button>
                    </div>
                ))}
            </div>
            <div className="drawer-foot">
                <p className="total">
                    <span>Total</span>
                    <span>{panier.reduce((total,a)=>{
                        return total+Number(a.price ??a.Price)
                    },0)} DH</span>
                </p>
            </div>
        </aside>
    </div>
    );
}