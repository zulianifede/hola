  function calculo(){

        var a=parseInt(document.getElementById("n1").value);
        var b=parseInt(document.getElementById("n2").value);
        var resultado=a+b;
        var op=document.getElementById("operar").value;

    if (op=="sumar"){
        resultado=a+b;
    }
    
    if (op=="restar"){
        resultado=a-b;
    }

    if (op=="multiplicar"){
        resultado=a*b;
    }

        document.getElementById("resultado2").innerHTML="el resultado de la suma es: " + resultado;

    
        }
    function validar(){
    var usuario=document.getElementById("nombre").value;
    var clave=document.getElementById("clave").value;

    if (usuario=="admin" && clave=="1234"){
        alert("bienvenido al sistema");
        window.location.href="sistema.html";
    } else {
        alert("usuario o clave incorrecta");
    }

    


  }
 