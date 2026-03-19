import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HelpSupport() {
  const navigate = useNavigate();

  const faqs = [
    {
      q: '領養流程需要多久時間？',
      a: '一般來說，從送出申請到完成面談與家訪，大約需要 1 到 2 週的時間。具體時間會根據中途之家與您的配合情況而有所不同。'
    },
    {
      q: '領養毛孩需要準備什麼？',
      a: '除了基本的飼養用品（如飼料、水碗、牽繩、貓砂盆等），最重要的是準備好一顆愛護牠們的心，以及足夠的陪伴時間與經濟能力。'
    },
    {
      q: '如果申請被拒絕怎麼辦？',
      a: '申請被拒絕並不代表您不適合養寵物，可能是因為目前的環境或條件與該毛孩的需求不完全相符。您可以嘗試申請其他毛孩，或與中途之家溝通了解原因。'
    },
    {
      q: '如何聯絡中途之家？',
      a: '當您的申請通過初步審核後，系統會自動發送消息，中途之家也會透過您留下的聯絡方式與您聯繫。您也可以在毛孩詳情頁面查看中途之家的聯絡資訊。'
    }
  ];

  return (
    <div className="pb-10 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-neutral-soft dark:border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <button 
            className="text-slate-900 dark:text-slate-100 p-2 hover:bg-primary/10 rounded-full transition-colors"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined block">arrow_back</span>
          </button>
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold tracking-tight">幫助與支援</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="p-6 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-primary pl-3 mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">常見問題 (FAQ)</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-neutral-soft dark:border-slate-700">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-start gap-2">
                  <span className="text-primary material-symbols-outlined text-xl shrink-0">help</span>
                  {faq.q}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-accent pl-3 mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">聯絡客服</h2>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-neutral-soft dark:border-slate-700 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-3xl text-primary">support_agent</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">需要更多協助嗎？</h3>
            <p className="text-sm text-slate-500 mb-6">
              如果您有其他問題或遇到系統錯誤，請隨時與我們的客服團隊聯繫。
            </p>
            <button className="w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-xl">mail</span>
              發送電子郵件
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
