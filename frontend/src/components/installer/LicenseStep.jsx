import React from "react";
import { FileText, Check } from "lucide-react";

export default function LicenseStep({ accepted, setAccepted }) {
  return (
    <div className="p-10 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">License Agreement</h2>
          <p className="text-xs text-slate-500">Please read the terms & conditions before continuing.</p>
        </div>
      </div>

      <div className="mt-6 flex-1 border border-slate-200 rounded-xl bg-slate-50/50 overflow-hidden flex flex-col">
        <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">Terms of Use</span>
          <span className="text-[10px] text-slate-400 font-mono">rev. 2026-01</span>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 text-xs leading-relaxed text-slate-600 space-y-3">
          <p className="font-bold text-slate-900 text-sm">
            PRINTKIOSK COUNTER AGENT — END USER LICENSE AGREEMENT
          </p>
          <p>
            This End User License Agreement (&ldquo;Agreement&rdquo;) is a legal contract between you (&ldquo;User&rdquo;, &ldquo;Licensee&rdquo;)
            and <span className="font-semibold text-slate-800">Flux Technologies</span> (&ldquo;Licensor&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
            By installing, copying, or otherwise using PrintKiosk (the &ldquo;Software&rdquo;), you agree to be bound by the
            terms of this Agreement.
          </p>

          <p className="font-semibold text-slate-800 pt-2">1. Ownership & Copyright</p>
          <p>
            The Software and all intellectual property rights therein — including but not limited to source code,
            interface designs, brand marks, and documentation — are and shall remain the exclusive property of
            <span className="font-semibold text-slate-800"> Flux Technologies</span>. All rights not expressly
            granted herein are reserved.
          </p>
          <p className="font-mono text-[11px] p-3 bg-white border border-slate-200 rounded-md text-slate-700">
            © 2026 Flux Technologies. All rights reserved.<br />
            PrintKiosk™ is a trademark of Flux Technologies.
          </p>

          <p className="font-semibold text-slate-800 pt-2">2. License Grant</p>
          <p>
            Subject to your compliance with this Agreement, Flux Technologies grants you a non-exclusive,
            non-transferable, revocable license to install and use the Software on printers and PCs authorised
            by your Flux-issued Agent Key.
          </p>

          <p className="font-semibold text-slate-800 pt-2">3. Data & Privacy</p>
          <p>
            The Software downloads encrypted customer files from a Flux-hosted API endpoint and decrypts them
            locally for printing. Files are automatically purged from local storage after successful print or
            error, and from remote storage per the retention policy configured by your store administrator.
          </p>

          <p className="font-semibold text-slate-800 pt-2">4. Auto-Update</p>
          <p>
            You acknowledge that the Software will periodically check for updates and may download and install
            them automatically or notify you to do so. Continued use of the Software constitutes acceptance of
            all updates.
          </p>

          <p className="font-semibold text-slate-800 pt-2">5. Restrictions</p>
          <p>
            You may not: (a) reverse-engineer or decompile the Software except as permitted by law;
            (b) redistribute the Software or Agent Key to unauthorised parties;
            (c) use the Software to print content that violates applicable law.
          </p>

          <p className="font-semibold text-slate-800 pt-2">6. Disclaimer of Warranty</p>
          <p>
            THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo; WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED. FLUX
            TECHNOLOGIES DISCLAIMS ALL WARRANTIES, INCLUDING WITHOUT LIMITATION IMPLIED WARRANTIES OF
            MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.
          </p>

          <p className="font-semibold text-slate-800 pt-2">7. Limitation of Liability</p>
          <p>
            IN NO EVENT SHALL FLUX TECHNOLOGIES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL
            DAMAGES ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE SOFTWARE.
          </p>

          <p className="font-semibold text-slate-800 pt-2">8. Termination</p>
          <p>
            This Agreement is effective until terminated. Flux Technologies may terminate your license at any
            time if you fail to comply with these terms.
          </p>

          <p className="font-semibold text-slate-800 pt-2">9. Governing Law</p>
          <p>
            This Agreement shall be governed by and construed in accordance with the laws of India. Any dispute
            shall be subject to the exclusive jurisdiction of the courts of Hyderabad, Telangana.
          </p>

          <p className="pt-3 border-t border-slate-200 text-slate-500">
            If you accept the terms of this Agreement, click the checkbox below and then click Next. If you do
            not accept the terms, click Cancel to exit the installer.
          </p>
        </div>
      </div>

      <label
        htmlFor="license-accept"
        data-testid="license-accept-row"
        className={`mt-4 flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
          accepted
            ? "bg-teal-50 border-teal-200"
            : "bg-white border-slate-200 hover:border-slate-300"
        }`}
      >
        <div
          className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all ${
            accepted ? "bg-teal-600 border-teal-600" : "bg-white border border-slate-300"
          }`}
        >
          {accepted && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
        </div>
        <input
          id="license-accept"
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="sr-only"
          data-testid="license-accept-checkbox"
        />
        <div className="flex-1">
          <div className="text-sm font-semibold text-slate-900">
            I have read and accept the terms of the License Agreement.
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            You must accept to proceed with installation.
          </div>
        </div>
      </label>
    </div>
  );
}
