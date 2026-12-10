<template>
  <div class="page-layout">
    <Header ref="headerMain" v-if="mainHeader && !elseHeader" />
    <HeaderElse ref="headerMain" v-if="!mainHeader && elseHeader" />
    <Nuxt />
    <div class="page-layout-spacer" aria-hidden="true"></div>
    <Footer ref="footer" />
  </div>
</template>

<script>
import Footer from '../components/Footer.vue'
export default {
  data () {
    return {
      mainHeader: true,
      elseHeader: false
    }
  },
  components: { Footer },
  mounted () {
    if (this.$route.path === '/' || this.$route.path === '/en') {
      this.mainHeader = true
      this.elseHeader = false
    } else {
      this.mainHeader = false
      this.elseHeader = true
    }
  },
  watch: {
    $route(to, from) {
      document.documentElement.style.overflow = "auto"
      if (to.path === '/' || to.path === '/en') {
        this.mainHeader = true
        this.elseHeader = false
      } else {
        this.mainHeader = false
        this.elseHeader = true
      }
    }
  }
}
</script>

<style>
.page-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-layout-spacer {
  flex: 1 0 auto;
}
</style>
