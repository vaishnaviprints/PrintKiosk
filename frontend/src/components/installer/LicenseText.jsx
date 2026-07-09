import React from "react";

/**
 * LicenseText — the actual body of the PrintKiosk EULA.
 * Extracted from LicenseStep so the parent stays focused on layout.
 */
export default function LicenseText() {
  return (
    <>
      <p className="font-bold text-slate-900 text-sm">
        PRINTKIOSK COUNTER AGENT — END USER LICENSE AGREEMENT
      </p>
      <p>
        This End User License Agreement (&ldquo;Agreement&rdquo;) is a legal contract between you
        (&ldquo;User&rdquo;, &ldquo;Licensee&rdquo;) and
        <span className="font-semibold text-slate-800"> Flux Technologies</span> (&ldquo;Licensor&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;). By installing, copying, or otherwise using PrintKiosk (the
        &ldquo;Software&rdquo;), you agree to be bound by the terms of this Agreement.
      </p>

      <p className="font-semibold text-slate-800 pt-2">1. Ownership &amp; Copyright</p>
      <p>
        The Software and all intellectual property rights therein — including but not limited to source code,
        interface designs, brand marks, and documentation — are and shall remain the exclusive property of
        <span className="font-semibold text-slate-800"> Flux Technologies</span>. All rights not expressly
        granted herein are reserved.
      </p>
      <p className="font-mono text-[11px] p-3 bg-white border border-slate-200 rounded-md text-slate-700">
        © 2026 Flux Technologies. All rights reserved.
        <br />
        PrintKiosk™ is a trademark of Flux Technologies.
      </p>

      <p className="font-semibold text-slate-800 pt-2">2. License Grant</p>
      <p>
        Subject to your compliance with this Agreement, Flux Technologies grants you a non-exclusive,
        non-transferable, revocable license to install and use the Software on printers and PCs authorised by
        your Flux-issued Agent Key.
      </p>

      <p className="font-semibold text-slate-800 pt-2">3. Data &amp; Privacy</p>
      <p>
        The Software downloads encrypted customer files from a Flux-hosted API endpoint and decrypts them
        locally for printing. Files are automatically purged from local storage after successful print or
        error, and from remote storage per the retention policy configured by your store administrator.
      </p>

      <p className="font-semibold text-slate-800 pt-2">4. Auto-Update</p>
      <p>
        You acknowledge that the Software will periodically check for updates and may download and install
        them automatically or notify you to do so. Continued use of the Software constitutes acceptance of all
        updates.
      </p>

      <p className="font-semibold text-slate-800 pt-2">5. Restrictions</p>
      <p>
        You may not: (a) reverse-engineer or decompile the Software except as permitted by law;
        (b) redistribute the Software or Agent Key to unauthorised parties;
        (c) use the Software to print content that violates applicable law.
      </p>

      <p className="font-semibold text-slate-800 pt-2">6. Disclaimer of Warranty</p>
      <p>
        THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo; WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED.
        FLUX TECHNOLOGIES DISCLAIMS ALL WARRANTIES, INCLUDING WITHOUT LIMITATION IMPLIED WARRANTIES OF
        MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.
      </p>

      <p className="font-semibold text-slate-800 pt-2">7. Limitation of Liability</p>
      <p>
        IN NO EVENT SHALL FLUX TECHNOLOGIES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL
        DAMAGES ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE SOFTWARE.
      </p>

      <p className="font-semibold text-slate-800 pt-2">8. Termination</p>
      <p>
        This Agreement is effective until terminated. Flux Technologies may terminate your license at any time
        if you fail to comply with these terms.
      </p>

      <p className="font-semibold text-slate-800 pt-2">9. Governing Law</p>
      <p>
        This Agreement shall be governed by and construed in accordance with the laws of India. Any dispute
        shall be subject to the exclusive jurisdiction of the courts of Hyderabad, Telangana.
      </p>

      <p className="pt-3 border-t border-slate-200 text-slate-500">
        If you accept the terms of this Agreement, click the checkbox below and then click Next. If you do not
        accept the terms, click Cancel to exit the installer.
      </p>
    </>
  );
}
