<template>
  <main class="center">
    <section class="card">
      <form @submit.prevent="signup">
        <div class="row">
          <label for="email">Email</label>
          <input id="email" type="email" placeholder="Email" v-model="email" required />
        </div>
        <div class="row">
          <label for="password">Password</label>
          <input id="password" type="password" placeholder="Password" v-model="password" required />
        </div>
        <div class="error" v-if="errors.length > 0">
          <p>the password is not valid -</p>
          <p v-for="error in errors" :key="error">{{ error }}</p>
        </div>
        <button class="primary" type="submit">Signup</button>
      </form>
    </section>
  </main>
</template>

<script>
export default {
  name: "SignupView",
  data() {
    return {
      email: "",
      password: "",
      // conditions that the password did not satisfy (filled when Signup is clicked)
      errors: []
    }
  },
  methods: {
    async signup() {
      const p = this.password
      const list = []
      if (p.length < 8 || p.length >= 15) {
        list.push("The password should be at least 8 characters and less than 15 characters")
      }
      if (!/[A-Z]/.test(p)) {
        list.push("Includes at least one uppercase alphabet character")
      }
      if ((p.match(/[a-z]/g) || []).length < 2) {
        list.push("Includes at least two lowercase alphabet characters")
      }
      if (!/[0-9]/.test(p)) {
        list.push("Includes at least one numeric value")
      }
      if (!/^[A-Z]/.test(p)) {
        list.push("It should start with an uppercase letter")
      }
      if (!p.includes("_")) {
        list.push("It should include the character _")
      }
      this.errors = list
      if (list.length === 0) {
        try {
          const res = await fetch("http://localhost:3000/auth/signup", {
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
            this.errors = [data.error || "Signup failed"]
            return
          }
          this.$router.push("/")
        } catch (err) {
          this.errors = ["Server error"]
        }
      }
    }
  }
}
</script>
