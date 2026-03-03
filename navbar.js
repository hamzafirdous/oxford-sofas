var nav=document.getElementById("navbar")
.innerHTML=`

     <nav class="navbar navbar-expand-lg navbar-dark fixed-top custom-nav">
  <div class="container-fluid px-4">
    
  <a class="navbar-brand href="">
      <img src="assests/images/oxford logo.png" alt="logo" height="60">
    </a>
   

    <button class="navbar-toggler shadow-none border-0" type="button" 
      data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav m-auto mb-2 mb-lg-0 align-items-lg-center">


        <li class="nav-item">
          <a class="nav-link active" href="index.html">Home</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="about.html">About-us</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="Compare.html">Compare</a>
        </li>

        

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
            Collections
          </a>
          <ul class="dropdown-menu animate">
            <li><a class="dropdown-item" href="collection.html#nova">Nova Collection</a></li>
            <li><a class="dropdown-item" href="collection.html#Grand">Grand Collection</a></li>
            <li><a class="dropdown-item" href="collection.html#luxury">Luxury Collection</a></li>
          </ul>
        </li>


       

      </ul>
      <ul class="navbar-nav " >
       <li class="nav-item">
          <a class="btn btn-glow ms-lg-3" href="contact.html">Contact Us</a>
        </li>
        </ul>
    </div>
  </div>
</nav>


`;