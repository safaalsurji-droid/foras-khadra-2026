import { useState } from 'react';

// 10 فرص بيئية تجريبية حسب كراسة المهمة
const mockOpportunities = [
  { id: 1, title: "منحة الماجستير في الاستدامة البيئية", type: "منحة", location: "ألمانيا", deadline: "2026-08-15", funding: "تمويل كامل" },
  { id: 2, title: "تدريب عملي في تقنيات الطاقة الشمسية", type: "تدريب", location: "الأردن", deadline: "2026-07-01", funding: "غير ممول" },
  { id: 3, title: "مسابقة ابتكار الحلول الخضراء للشباب", type: "مسابقة", location: "الإمارات", deadline: "2026-09-10", funding: "جوائز مالية" },
  { id: 4, title: "زمالة أبحاث التغير المناخي والزراعة المستدامة", type: "منحة", location: "مصر", deadline: "2026-08-30", funding: "تمويل جزئي" },
  { id: 5, title: "برنامج تدريبي في إدارة النفايات الذكية", type: "تدريب", location: "السعودية", deadline: "2026-07-20", funding: "ممول بالكامل" },
  { id: 6, title: "جائزة أفضل مشروع ناشئ في تدوير البلاستيك", type: "مسابقة", location: "تونس", deadline: "2026-10-05", funding: "جوائز مالية" },
  { id: 7, title: "منحة دكتوراه في الهندسة البيئية والتنمية المستدامة", type: "منحة", location: "قطر", deadline: "2026-11-01", funding: "تمويل كامل" },
  { id: 8, title: "ورشة عمل مكثفة حول المباني الخضراء والعمارة المستدامة", type: "تدريب", location: "العراق", deadline: "2026-07-15", funding: "غير ممول" },
  { id: 9, title: "هاكاثون حلول الطاقة المتجددة للمدن الذكية", type: "مسابقة", location: "المغرب", deadline: "2026-09-25", funding: "جوائز مالية" },
  { id: 10, title: "تدريب صيفي في الحفاظ على التنوع البيولوجي", type: "تدريب", location: "عمان", deadline: "2026-07-30", funding: "ممول بالكامل" }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedFunding, setSelectedFunding] = useState('');

  // منطق الفلترة والبحث الفوري (Live Search)
  const filteredOpportunities = mockOpportunities.filter((opp) => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === '' || opp.type === selectedType;
    const matchesFunding = selectedFunding === '' || opp.funding.includes(selectedFunding);
    return matchesSearch && matchesType && matchesFunding;
  });

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', display: 'flex', flexDirection: 'column', direction: 'rtl', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* الهيدر مع الهوية البصرية */}
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderBottom: '4px solid #2E7D32', padding: '15px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ backgroundColor: '#2E7D32', color: 'white', fontWeight: 'bold', padding: '10px', borderRadius: '8px', fontSize: '14px' }}>
              فرص خضراء
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '22px', color: '#111827' }}>فرص خضراء</h1>
              <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>منصتك نحو مستقبل مستدام</p>
            </div>
          </div>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <a href="#" style={{ color: '#2E7D32', fontWeight: 'bold', textDecoration: 'none' }}>الرئيسية</a>
            <a href="#" style={{ color: '#4b5563', textDecoration: 'none' }}>عن المنصة</a>
            <a href="#" style={{ color: '#4b5563', textDecoration: 'none' }}>اتصل بنا</a>
          </nav>
        </div>
      </header>

      {/* المحتوى الرئيسي */}
      <main style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px', flex: 1, width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#111827', margin: '0 0 10px 0' }}>
            اكتشف <span style={{ color: '#2E7D32' }}>الفرص الخضراء</span> المتاحة
          </h2>
          <p style={{ color: '#4b5563', fontSize: '15px' }}>ابحث وفلتر بين المنح، التدريبات، والمسابقات البيئية للشباب العربي.</p>
        </div>

        {/* شريط البحث والفلترة الذكي */}
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', marginBottom: '40px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: '1 1 250px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>ابحث عن فرصة</label>
            <input
              type="text"
              placeholder="اكتب عنوان الفرصة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '8px', boxSizing: 'border-box', outline: 'none' }}
            />
          </div>
          <div style={{ flex: '1 1 200px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>نوع الفرصة</label>
            <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)} style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '8px', backgroundColor: 'white', boxSizing: 'border-box' }}>
              <option value="">الكل</option>
              <option value="منحة">منحة</option>
              <option value="تدريب">تدريب</option>
              <option value="مسابقة">مسابقة</option>
            </select>
          </div>
          <div style={{ flex: '1 1 200px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>حالة التمويل</label>
            <select value={selectedFunding} onChange={(e) => setSelectedFunding(e.target.value)} style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '8px', backgroundColor: 'white', boxSizing: 'border-box' }}>
              <option value="">الكل</option>
              <option value="كامل">ممول بالكامل</option>
              <option value="جزئي">تمويل جزئي</option>
              <option value="غير ممول">غير ممول</option>
              <option value="جوائز">جوائز مالية</option>
            </select>
          </div>
        </div>

        {/* شبكة عرض بطاقات الفرص */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
          {filteredOpportunities.map((opp) => (
            <div key={opp.id} style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <span style={{ padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: '700', backgroundColor: '#e8f5e9', color: '#2E7D32' }}>
                    {opp.type}
                  </span>
                  <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: '500' }}>📍 {opp.location}</span>
                </div>
                <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#111827', lineHeight: '1.5' }}>{opp.title}</h3>
              </div>
              <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#4b5563', marginBottom: '15px' }}>
                  <div><span style={{ color: '#9ca3af' }}>التمويل:</span> {opp.funding}</div>
                  <div><span style={{ color: '#9ca3af' }}>آخر موعد:</span> {opp.deadline}</div>
                </div>
                <button style={{ width: '100%', backgroundColor: '#EF6C00', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '14px', fontWeight: '700', cursor: 'pointer' }}>
                  تقديم الآن
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* الفوتر */}
      <footer style={{ backgroundColor: '#111827', color: '#9ca3af', padding: '20px', textAlign: 'center', fontSize: '14px', marginTop: '60px' }}>
        <p style={{ margin: 0 }}>© 2026 فرص خضراء - جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}

export default App;