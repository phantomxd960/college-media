import { useEffect, useState } from "react";
import { listAccounts, setAccountVerified, type BaseAccount, getAccountByEmail } from "@/lib/accounts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  const [accounts, setAccounts] = useState<BaseAccount[]>(listAccounts());
  const refresh = () => setAccounts(listAccounts());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === 'accounts.v1') refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const organizers = accounts.filter((a) => a.type === 'organizer');

  return (
    <main>
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-bold">Admin – Organizer Verification</h1>
          <Card className="p-4">
            <div className="grid grid-cols-1 gap-3">
              {organizers.length === 0 ? (
                <div className="text-sm text-muted-foreground">No organizer accounts.</div>
              ) : (
                organizers.map((o) => (
                  <div key={o.email} className="grid gap-2 rounded border p-3 sm:grid-cols-5 sm:items-center">
                    <div className="sm:col-span-2">
                      <div className="font-medium">{o.name}</div>
                      <div className="text-xs text-muted-foreground">{o.email}</div>
                    </div>
                    <div>
                      <div className="text-sm">{o.college}</div>
                      <div className="text-xs text-muted-foreground">{o.location}</div>
                    </div>
                    <div className="text-sm">
                      {o.documentName ? (
                        <>
                          <div>Doc: {o.documentName}</div>
                          <div className="mt-1">
                            <Button size="xs" variant="outline" onClick={() => {
                              const acc = getAccountByEmail(o.email);
                              if (!acc || !acc.documentData) return alert('No document available');
                              // Open document data URL in new tab
                              const win = window.open(acc.documentData, '_blank', 'noopener,noreferrer');
                              if (!win) alert('Unable to open document in new tab');
                            }}>Open</Button>
                          </div>
                        </>
                      ) : 'No document'}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs ${o.verified ? 'text-green-400' : 'text-yellow-400'}`}>{o.verified ? 'Verified' : 'Pending'}</span>
                      {o.verified ? (
                        <Button size="sm" variant="outline" onClick={() => { setAccountVerified(o.email, false); refresh(); }}>Unverify</Button>
                      ) : (
                        <Button size="sm" className="gold-gradient text-black hover:opacity-90" onClick={() => { setAccountVerified(o.email, true); refresh(); }}>Verify</Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
