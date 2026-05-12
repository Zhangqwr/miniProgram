import appBaseRequest from '@/utils/appBaseRequest'

export function getChannelPraise() {
  return appBaseRequest({
    url: '/admin-api/partner/adjust-level-policy/get-person-policy',
    method: 'get',
  })
}
