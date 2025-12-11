/**
 * axios 설정
 * 요청/응답 인터셉터 및 오류 공통 처리
 */
import axios from 'axios';
import router from '../../router';
import vue from '../../main'

export async function getAxiosInstance() {
  var baseURL, instance

  baseURL = 'http://couy.xyz:3000/';

  /** 
   * 요청 실패 시 공통 처리
   * @param {Number} status HTTP 상태 코드
   */
  const errorHandle = (status, response) => {
    const fallbackMsg = (response && response.data && response.data.msg) || '서버에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.';
    switch (status) {
      case 401:
        vue.$store.commit("set_sys_info", {
          msg: `
          😭${fallbackMsg}
          `,
          type: 'warning'
        });
        break;
      case 403:
        vue.$store.commit("set_sys_info", {
          msg: `
          😭${fallbackMsg}
          `,
          type: 'warning'
        });
        break;
      case 404:
        vue.$store.commit("set_sys_info", {
          msg: `
          😭${fallbackMsg}
          `,
          type: 'warning'
        });
        break;
      default:
        vue.$store.commit("set_sys_info", {
          msg: `
          😭${fallbackMsg}
          `,
          type: 'warning'
        });
    }
  }

  // axios 인스턴스 생성
  instance = axios.create({
    timeout: 1000 * 12 // 12초 요청 타임아웃
    // transformRequest: data => qs.stringify(data)
  });
  if (process.env.NODE_ENV == 'development') {
    // 개발 환경
    instance.defaults.baseURL = baseURL;
  } else if (process.env.NODE_ENV == 'debug') {
    // debug
    instance.defaults.baseURL = baseURL;
  } else if (process.env.NODE_ENV == 'production') {
    // 운영 환경
    instance.defaults.baseURL = baseURL;
  }
  // POST 요청 헤더 설정
  instance.defaults.headers.post['Content-Type'] = 'application/json;charset=UTF-8';

  // 응답 인터셉터
  instance.interceptors.response.use(
    // 성공
    res => res.status === 200 ? Promise.resolve(res) : Promise.reject(res),
    // 실패
    error => {
      const {
        response
      } = error;
      if (response) {
        errorHandle(response.status, response);

        return Promise.reject(response);
      } else {
        vue.$store.commit("set_sys_info", {
          msg: `
          😭서버와의 통신에 실패했습니다. 잠시 후 다시 시도해 주세요.
          `,
          type: 'warning'
        });
      }
    });

  return instance
}
