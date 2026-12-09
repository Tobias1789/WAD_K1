<template>
  <main>
    <aside></aside>
    <section class="feed">
    <button class="primary" type="button" @click="logout">Logout</button>
    <button class="primary" type="button" @click="resetLikes">
        Reset likes
      </button>
      <PostComponent
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />
    </section>
    <aside></aside>
  </main>
</template>

<script>
import PostComponent from "@/components/PostComponent.vue"

export default {
  name: "HomeView",
  components: {
    PostComponent
  },
  computed: {
    // Hangib andmed otse Vuex Store'ist (Task 4.1 nõue)
    posts() {
      return this.$store.state.postsList
    }
  },
   methods: {
    resetLikes() {
      this.$store.commit("RESET_LIKES")
    },
    async logout() {
    await fetch("http://localhost:3000/auth/logout", {
      credentials: "include"
    })
    this.$router.push("/login")
    }
  }
}
</script>
