ㄋpt>
</head>
<body>
  <div class="news-contents wrapper">
    <article>
      <img src="OX.png" />
      <h1>內用當前號碼</h1>
      <h3 class="number">0</h3>
      <section class="btn">
        <button class="reduce">－1</button>
        <button class="add">＋1</button>
        <button class="minusten">-10</button>
        <button class="ten">+10</button>
        <button class="zero">歸零</button>
      </section>
      <h2> 獲取最新號碼,請從新整理</h2>
      <ol>
        <p>注意事项：</p>
        <li>依照牛庵經驗每個號碼吃飯時間約<font color="red">15-20</font>分鐘。</li>
        <li>過號後，請回現場通知服務人員，虛延後1號。</li>
        <li>當前號碼與您手邊號碼相聚3個號碼內請回線長等候</li>
      </ol>
    </article>
  </div>
  <footer>
    <div class="wrapper">
      <a><small>&copy; 2022 Manabox</small></a>
    </div>
  </footer>

  <script>
    // Firebase 配置
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_SENDER_ID",
      appId: "YOUR_APP_ID"
    };

    // 初始化 Firebase
    const app = firebase.initializeApp(firebaseConfig);
    const database = firebase.database(app);

    // 获取当前号码并更新显示
    database.ref('currentNumber').on('value', (snapshot) => {
      const currentNumber = snapshot.val();
      document.querySelector('.number').textContent = currentNumber;
    });

    // 更新 Firebase 中的号码
    function updateNumber(newNumber) {
      database.ref('currentNumber').set(newNumber);
    }

    // 按钮事件监听
    document.querySelector('.reduce').addEventListener('click', () => {
      const currentNumber = parseInt(document.querySelector('.number').textContent);
      updateNumber(currentNumber - 1);
    });

    document.querySelector('.add').addEventListener('click', () => {
      const currentNumber = parseInt(document.querySelector('.number').textContent);
      updateNumber(currentNumber + 1);
    });

    document.querySelector('.minusten').addEventListener('click', () => {
      const currentNumber = parseInt(document.querySelector('.number').textContent);
      updateNumber(currentNumber - 10);
    });

    document.querySelector('.ten').addEventListener('click', () => {
      const currentNumber = parseInt(document.querySelector('.number').textContent);
      updateNumber(currentNumber + 10);
    });

    document.querySelector('.zero').addEventListener('click', () => {
      updateNumber(0);
    });
  </script>
</body>
</html>
