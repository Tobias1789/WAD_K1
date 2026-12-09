<template>
  <main class="center">
    <section class="card">
      <form @submit.prevent="login">
        <div class="row">
          <label for="email">Email</label>
          <input id="email" type="email" placeholder="Email" v-model="email" required />
        </div>
        <div class="row">
          <label for="password">Password</label>
          <input id="password" type="password" placeholder="Password" v-model="password" required />
        </div>
        <p class="error" v-if="error">{{ error }}</p>
        <div class="actions">
          <button class="primary" type="submit">Login</button>
          <span>Or</span>
          <button class="primary" type="button" @click="$router.push('/signup')">Signup</button>
        </div>
      </form>
    </section>
  </main>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
      password: "",
      error: ""
    }
  },
  methods: {
    async login() {
      this.error = ""
      try {
        const res = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email: this.email,
            password: this.password
          })
        })
        const data = await res.json()
        if (!res.ok) {
          this.error = data.error || "Login failed"
          return
        }
        this.$router.push("/")
      } catch (err) {
        this.error = "Server error"
      }
    }
  }
}
</script>

<style scoped>
.actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>