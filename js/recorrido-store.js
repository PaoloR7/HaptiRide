(function () {
  'use strict';
  const dbName = 'haptiride-navegacion';
  const storeName = 'recorridos';
  const activeKey = 'activo';
  let pending = Promise.resolve();

  function openDb() {
    return new Promise(function (resolve, reject) {
      const request = indexedDB.open(dbName, 1);
      request.onupgradeneeded = function () {
        if (!request.result.objectStoreNames.contains(storeName)) request.result.createObjectStore(storeName);
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error); };
    });
  }

  function transaction(mode, action) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(storeName, mode);
        const request = action(tx.objectStore(storeName));
        let result;
        request.onsuccess = function () { result = request.result; };
        tx.oncomplete = function () { db.close(); resolve(result); };
        tx.onabort = function () { db.close(); reject(tx.error); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      });
    });
  }

  function enqueue(action) {
    pending = pending.catch(function () {}).then(action);
    return pending;
  }

  window.haptiRecorridoStore = {
    save: function (value) { return enqueue(function () { return transaction('readwrite', function (store) { return store.put(value, activeKey); }); }); },
    read: function () { return pending.catch(function () {}).then(function () { return transaction('readonly', function (store) { return store.get(activeKey); }); }); },
    remove: function () { return enqueue(function () { return transaction('readwrite', function (store) { return store.delete(activeKey); }); }); }
  };
})();
