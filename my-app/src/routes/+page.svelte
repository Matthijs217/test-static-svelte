<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<script>
  let { data } = $props();
</script>
<ul>
  {#each data.article as article}
    <li>{article.titel}</li>
    <li>{article.body}</li>
  {/each}
</ul>