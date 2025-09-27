const myPromise = new Promise((resolve, reject) => {
  // Simulate an asynchronous operation
  const failData = {
    errorCode: -1,
    errorMsg: 'Please try again!'
  }
  setTimeout(() => {
    let success = true; // Or false for rejection
    if (success) {
      resolve("Operation successful!");
    } else {
      reject(failData);
    }
  }, 2000);
});

const baseApi = {
    myPromise
}
export default baseApi;
