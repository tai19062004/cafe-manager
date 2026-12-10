import { call, put, takeLatest } from 'redux-saga/effects';
import orderApi from '../../api/orderApi.js';
import {
  fetchNotificationsRequest,
  fetchNotificationsSuccess,
  fetchNotificationsFailure,
} from '../slices/notificationSlice.js';

function* handleFetchNotifications(action) {
  try {
    const res = yield call(orderApi.getNotifications);
    if (res.success) {
      yield put(fetchNotificationsSuccess(res.data));
      if (action.payload?.onSuccess) {
        action.payload.onSuccess(res.data);
      }
    }
  } catch {
    yield put(fetchNotificationsFailure());
  }
}

export default function* notificationSaga() {
  yield takeLatest(fetchNotificationsRequest.type, handleFetchNotifications);
}
