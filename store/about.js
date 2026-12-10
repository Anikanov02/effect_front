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
      .get(`${process.env.apiUrl}/api/homa-page?populate[about][populate][aboutBlock][populate]=*&populate=instagram&locale=${this.$i18n.locale}`, {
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
  about: state => state.data && state.data?.data?.attributes?.about?.aboutBlock ? state.data?.data?.attributes?.about?.aboutBlock : [],
  instagram: state => state.data && state.data?.data?.attributes?.instagram ? state.data?.data?.attributes?.instagram : {}
}
