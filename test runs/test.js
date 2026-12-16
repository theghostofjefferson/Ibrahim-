try{
    const response= await fetch('https://apis.scrimba.com/jsonplaceholder/posts')
    if(!response.ok){
        throw new Error("Prblm with API")
    }
    const data=await response.json()
    console.log(data)
}
catch(err){
    console.log("err")
}
