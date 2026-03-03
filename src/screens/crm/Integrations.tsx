import React, { useState } from 'react';

export default function Integrations() {
  const [isPetpoojaConnected, setIsPetpoojaConnected] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Integrations</h2>
          <p className="text-sm text-text-secondary mt-1">Connect your CRM with third-party tools and platforms.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Petpooja Integration Card */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-orange-600 text-2xl">restaurant</span>
              </div>
              <div>
                <h3 className="font-bold text-text-primary text-lg">Petpooja</h3>
                <p className="text-xs text-text-secondary">Restaurant POS System</p>
              </div>
            </div>
            {isPetpoojaConnected ? (
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">check_circle</span> Connected
              </span>
            ) : (
              <span className="bg-black/5 text-text-secondary text-xs font-bold px-2 py-1 rounded-full">
                Not Connected
              </span>
            )}
          </div>
          
          <p className="text-sm text-text-secondary flex-1">
            Sync customer data, order history, and loyalty points directly from your Petpooja POS to the CRM for targeted marketing and analytics.
          </p>

          <div className="flex flex-col gap-2 mt-2">
            {isPetpoojaConnected ? (
              <>
                <div className="flex items-center justify-between text-xs text-text-secondary bg-black/5 p-2 rounded">
                  <span>Last Synced:</span>
                  <span className="font-bold text-text-primary">10 mins ago</span>
                </div>
                <button 
                  onClick={() => setIsPetpoojaConnected(false)}
                  className="w-full py-2 border border-red-200 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition-colors cursor-pointer mt-2"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsPetpoojaConnected(true)}
                className="w-full py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors cursor-pointer mt-2"
              >
                Connect Petpooja
              </button>
            )}
          </div>
        </div>

        {/* Other Integrations Placeholders */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4 opacity-75">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-blue-600 text-2xl">mail</span>
              </div>
              <div>
                <h3 className="font-bold text-text-primary text-lg">Mailchimp</h3>
                <p className="text-xs text-text-secondary">Email Marketing</p>
              </div>
            </div>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">check_circle</span> Connected
            </span>
          </div>
          <p className="text-sm text-text-secondary flex-1">
            Sync leads and contacts to Mailchimp audiences for automated email campaigns.
          </p>
          <button className="w-full py-2 border border-border text-text-secondary rounded-lg text-sm font-bold hover:bg-black/5 transition-colors cursor-pointer mt-4">
            Manage Settings
          </button>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4 opacity-75">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-green-600 text-2xl">chat</span>
              </div>
              <div>
                <h3 className="font-bold text-text-primary text-lg">WhatsApp Business</h3>
                <p className="text-xs text-text-secondary">Messaging</p>
              </div>
            </div>
            <span className="bg-black/5 text-text-secondary text-xs font-bold px-2 py-1 rounded-full">
              Not Connected
            </span>
          </div>
          <p className="text-sm text-text-secondary flex-1">
            Send automated alerts, payment links, and support messages via WhatsApp.
          </p>
          <button className="w-full py-2 bg-black/5 text-text-primary rounded-lg text-sm font-bold hover:bg-black/10 transition-colors cursor-pointer mt-4">
            Connect WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
