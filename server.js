const express = require('express');
const app = express();

app.use(express.json());

// صفحة تسجيل الدخول التجريبية
app.get('/', (req, res) => {
    res.send(`
        <div style="text-align:center; padding:50px; font-family:sans-serif;">
            <h2>🏨 بوابة شبكة الفندق الذكية (HAINON)</h2>
            <p>أدخل كرت الإنترنت للاتصال:</p>
            <input id="code" type="text" placeholder="رمز الكرت" style="padding:10px; text-align:center;"><br><br>
            <button onclick="send()" style="padding:10px 20px; background:green; color:white; border:none; border-radius:5px;">تفعيل</button>
            <script>
                async function send() {
                    const code = document.getElementById('code').value;
                    const res = await fetch('/login', {
                        method: 'POST',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify({ code })
                    });
                    const data = await res.json();
                    alert(data.msg);
                }
            </script>
        </div>
    `);
});

// API التحقق
app.post('/login', (req, res) => {
    if (req.body.code === "HOTEL2026") {
        res.json({ msg: "✅ تم التفعيل بنجاح! السيرفر سمح لجهازك بالمرور." });
    } else {
        res.json({ msg: "❌ الكرت خاطئ!" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
