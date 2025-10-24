
function logOut(req, res){
      res.clearCookie('access');  
      console.log(`redirigiendo al login a usuario: ${req.usuario.username}`);
      res.redirect("/index.html");

}
module.exports = logOut;