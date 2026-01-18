<script lang="ts">
    let list: HTMLUListElement;
    let enabled = $state<boolean>(false);

    function toggleNav(state?: boolean) {
        enabled = state || !enabled;
        list.classList.toggle('enabled');
    }
</script>


<nav>
    <div class="hamburger" onclick={toggleNav}></div>
    <ul bind:this={list}>
        <li><a href="#actueel" onclick={() => toggleNav(false)}>Actueel</a></li>
        <li><a href="#club" onclick={() => toggleNav(false)}>Onze club</a></li>
        <li><a href="#kata" onclick={() => toggleNav(false)}>Kata</a></li>
        <li><a href="#kumite" onclick={() => toggleNav(false)}>Kumite</a></li>
        <li><a href="#contact" onclick={() => toggleNav(false)}>Contact</a></li>
    </ul>
</nav>