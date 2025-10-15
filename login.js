<script>
    const container = document.querySelector('.contain');
    const signinBtn = document.getElementById('signin-left');
    const signupBtn = document.getElementById('signin-right');

    signinBtn.addEventListener('click', ()=> {
        container.classList.remove("right-panel-active");
    });

    signupBtn.addEventListener('click', ()=> {
        container.classList.add("right-panel-active");
    });
</script>
