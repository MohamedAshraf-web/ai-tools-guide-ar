import React, { useState } from 'react';

type Tool = { id: string; name: string; maker: string; cat: string; what: string; good: string; url: string; host: string };

const tools: Tool[] = [
    { id: 'chatgpt', name: 'ChatGPT', maker: 'OpenAI', cat: 'chat', what: 'مساعد محادثة يكتب ويلخص ويشرح ويحلل ملفات وصور.', good: 'مناسب لأي مهمة يومية: كتابة، أفكار، شرح مفاهيم.', url: 'https://chatgpt.com', host: 'chatgpt.com' },
    { id: 'claude', name: 'Claude', maker: 'Anthropic', cat: 'chat', what: 'مساعد محادثة قوي في الكتابة الطويلة وقراءة المستندات والبرمجة.', good: 'مناسب لو شغلك فيه نصوص طويلة أو كود.', url: 'https://claude.ai', host: 'claude.ai' },
    { id: 'perplexity', name: 'Perplexity', maker: 'Perplexity AI', cat: 'search', what: 'محرك بحث بيجاوب بالذكاء الاصطناعي ويعرض المصادر جنب الإجابة.', good: 'مناسب لما تحتاج إجابة سريعة معاها مصدر تراجعه.', url: 'https://www.perplexity.ai', host: 'perplexity.ai' },
    { id: 'gamma', name: 'Gamma', maker: 'Gamma', cat: 'create', what: 'بتكتب الفكرة وهو يطلعلك عرض تقديمي أو مستند أو صفحة جاهزة.', good: 'مناسب للعروض السريعة من غير تصميم من الصفر.', url: 'https://gamma.app', host: 'gamma.app' },
    { id: 'canva', name: 'Canva', maker: 'Canva', cat: 'create', what: 'تصميم صور وفيديوهات وعروض بقوالب جاهزة وأدوات ذكاء اصطناعي.', good: 'مناسب للصور المصغرة والبوستات.', url: 'https://www.canva.com', host: 'canva.com' },
    { id: 'notion', name: 'Notion', maker: 'Notion Labs', cat: 'work', what: 'مساحة شغل للملاحظات والمهام والجداول، وفيها مساعد ذكاء اصطناعي.', good: 'مناسب لتنظيم المذاكرة والمشاريع في مكان واحد.', url: 'https://www.notion.com', host: 'notion.com' },
    { id: 'fireflies', name: 'Fireflies', maker: 'Fireflies.ai', cat: 'work', what: 'بيسجل الاجتماعات وبيكتب لها نص وملخص تلقائي.', good: 'مناسب لو عندك اجتماعات كتير ومحتاج ملاحظاتها.', url: 'https://fireflies.ai', host: 'fireflies.ai' },
    { id: 'grammarly', name: 'Grammarly', maker: 'Grammarly', cat: 'write', what: 'بيصحح الكتابة الإنجليزية ويقترح تحسينات في الأسلوب.', good: 'مناسب للإيميلات والرسائل بالإنجليزي.', url: 'https://www.grammarly.com', host: 'grammarly.com' },
];

const cats = [
    { id: 'all', label: 'الكل' },
    { id: 'chat', label: 'محادثة' },
    { id: 'search', label: 'بحث' },
    { id: 'create', label: 'تصميم' },
    { id: 'work', label: 'شغل' },
    { id: 'write', label: 'كتابة' },
];

const picks = [
    { who: 'طالب', tool: 'Perplexity ثم Notion', why: 'بحث بمصادر، وتنظيم المذاكرة في مكان واحد.' },
    { who: 'صانع محتوى', tool: 'Canva ثم ChatGPT', why: 'تصميم الصور المصغرة، وأفكار وعناوين للفيديوهات.' },
    { who: 'موظف', tool: 'Fireflies ثم Claude', why: 'ملخص الاجتماعات، وكتابة تقارير طويلة.' },
];

const faq = [
    { q: 'هل لازم أدفع؟', a: 'أغلب الأدوات فيها خطة مجانية بحدود. الأسعار والحدود بتتغير، فشوفها من موقع كل أداة قبل ما تشترك.' },
    { q: 'أبدأ بأنهي أداة؟', a: 'ابدأ بأداة واحدة من نوع المحادثة، واستخدمها في شغلك الحقيقي أسبوع. بعدها ضيف أداة تانية لو احتجت.' },
    { q: 'هل الأدوات بتفهم عربي؟', a: 'أدوات المحادثة بتتعامل مع العربي كويس. راجع النتيجة دايماً، خصوصاً في الأرقام والمعلومات.' },
];

export function App() {
    const [cat, setCat] = useState('all');
    const shown = tools.filter((t) => cat === 'all' || t.cat === cat);
    return <div className="g-root" dir="rtl" lang="ar">
        <header className="g-hero">
            <p className="g-kicker">دليل مبسّط</p>
            <h1>أدوات الذكاء الاصطناعي، من غير ما تتوه</h1>
            <p className="g-lead">{tools.length} أدوات مشهورة، كل واحدة بسطر يشرح بتعمل إيه ومين يستفيد منها.</p>
            <a className="g-cta" href="#tools">شوف الأدوات</a>
        </header>

        <section id="tools" className="g-section">
            <h2>الأدوات</h2>
            <div className="g-chips" role="group" aria-label="تصفية حسب النوع">
                {cats.map((c) => <button key={c.id} type="button" className="g-chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>)}
            </div>
            <p className="g-count" aria-live="polite">{shown.length} من {tools.length}</p>
            <ul className="g-grid">
                {shown.map((t) => <li key={t.id} className="g-card">
                    <div className="g-card-top"><span className="g-logo" aria-hidden="true">{t.name[0]}</span><div><h3 dir="ltr">{t.name}</h3><span className="g-maker" dir="ltr">{t.maker}</span></div></div>
                    <p>{t.what}</p>
                    <p className="g-good">{t.good}</p>
                    <a className="g-link" href={t.url} target="_blank" rel="noopener noreferrer"><bdi>{t.host}</bdi> ↗</a>
                </li>)}
            </ul>
        </section>

        <section className="g-section g-alt">
            <h2>أبدأ بإيه؟</h2>
            <div className="g-table" role="table" aria-label="اقتراحات حسب نوع المستخدم">
                {picks.map((p) => <div className="g-row" role="row" key={p.who}>
                    <div className="g-who" role="cell">{p.who}</div>
                    <div className="g-tool" role="cell" dir="auto">{p.tool}</div>
                    <div className="g-why" role="cell">{p.why}</div>
                </div>)}
            </div>
        </section>

        <section className="g-section">
            <h2>أسئلة بتتكرر</h2>
            {faq.map((f) => <details className="g-faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>

        <footer className="g-foot">الوصف مختصر وعام. تفاصيل الأسعار والمزايا من موقع كل أداة.</footer>
    </div>;
}
