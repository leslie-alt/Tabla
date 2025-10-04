import{Router} from "express"//desestructurscion{Router}

const router=Router()

const artistas=["van vog", "bethoven", "mozart"]
router.get("/",(req,res)=>{

	res.render("home",{artistas})

})
router.get("/info/:c/:texto",(req,res)=>{
	var c=req.params.c
	var texto=req.params.texto
	console.log(c)
	res.render("info",{c,texto})
})

router.get("/contactanos",(req,res)=>{
	res.render("contactanos")
})

export default router