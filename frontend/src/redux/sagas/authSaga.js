import { call, put, takeLatest } from 'redux-saga/effects';
import authApi from '../../api/authApi.js';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure,
  fetchMeRequest,
  fetchMeSuccess,
  fetchMeFailure,
  changePasswordRequest,
  changePasswordSuccess,
  changePasswordFailure,
} from '../slices/authSlice.js';

function* handleLogin(action) {
  try {
    const { data, onSuccess, onError } = action.payload;
    const res = yield call(authApi.login, data);
    if (res.success) {
      yield put(loginSuccess(res.data));
      if (onSuccess) onSuccess(res.data);
    }
  } catch (err) {
    yield put(loginFailure(err.message));
    if (action.payload?.onError) action.payload.onError(err.message);
  }
}

function* handleRegister(action) {
  try {
    const { data, onSuccess, onError } = action.payload;
    const res = yield call(authApi.register, data);
    if (res.success) {
      yield put(registerSuccess(res.data));
      if (onSuccess) onSuccess(res.data);
    }
  } catch (err) {
    yield put(registerFailure(err.message));
    if (action.payload?.onError) action.payload.onError(err.message);
  }
}

function* handleFetchMe() {
  try {
    const res = yield call(authApi.getMe);
    if (res.success) {
      yield put(fetchMeSuccess(res.data));
    }
  } catch {
    yield put(fetchMeFailure());
  }
}

function* handleChangePassword(action) {
  try {
    const { data, onSuccess, onError } = action.payload;
    const res = yield call(authApi.changePassword, data);
    if (res.success) {
      yield put(changePasswordSuccess());
      if (onSuccess) onSuccess(res.data);
    }
  } catch (err) {
    yield put(changePasswordFailure(err.message));
    if (action.payload?.onError) action.payload.onError(err.message);
  }
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(registerRequest.type, handleRegister);
  yield takeLatest(fetchMeRequest.type, handleFetchMe);
  yield takeLatest(changePasswordRequest.type, handleChangePassword);
}
