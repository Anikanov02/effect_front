export const state = () => ({
    data: null,
  })

  export const mutations = {
    setData(state, data) {
      state.data = data
    }
  }

  export const actions = {
    async fetch({getters, commit}) {
      if(!getters.data) {
        await this.$axios
        .get(`${process.env.apiUrl}/api/dityacha-naglyadova-radas?populate=*&locale=${this.$i18n.locale}`, {
          headers: {
            Authorization: `Bearer ${process.env.tokken}`
          }
        })
        .then(({data}) => {
          commit('setData', data)
        })
      }
    }
  }

  export const getters = {
    team: state => state.data && Array.isArray(state.data.data) ? state.data.data : []
  }

