const approveBtn = document.getElementById("approveBtn")

approveBtn.onclick = () => {

document.getElementById("tasks").scrollIntoView({
behavior:"smooth"
})

}

const images = [

"nft/1.png",
"nft/2.png",
"nft/3.png",
"nft/4.png",
"nft/5.png",
"nft/6.png",
"nft/7.png",
"nft/8.png",
"nft/9.png",
"nft/10.png",
"nft/11.png",
"nft/12.png",
"nft/13.png",
"nft/14.png",
"nft/15.png",
"nft/16.png",
"nft/17.png",
"nft/18.png",
"nft/19.png",
"nft/20.png"

]

let i = 0

setInterval(()=>{

document.body.style.backgroundImage = `url(${images[i]})`

document.body.style.backgroundSize = "cover"
document.body.style.backgroundPosition = "center"

i++

if(i >= images.length){
i = 0
}

},4000)