"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { CertificatePixelIcon } from "@/components/icons/PixelIcons";
import CRTImage from "@/components/CRTImage";

export default function CredentialsWindow() {
  const { publications, credentials } = PORTFOLIO_DATA;

  return (
    <div className="p-5 sm:p-6 space-y-5">
      {/* Header Banner */}
      <div className="flex items-center justify-between border-b border-black pb-4">
        <div className="flex items-center gap-3">
          <div className="border border-black bg-neutral-50 p-1.5 shadow-[1px_1px_0px_#000]">
            <CertificatePixelIcon size={32} />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-black">
              Publications, Certifications &amp; Honors
            </h2>
            <p className="text-xs text-neutral-600 font-mono">
              {publications.length} Publication • {credentials.length} Verified
              Credentials • Research, Cloud/AI, Standards &amp; Honors
            </p>
          </div>
        </div>
      </div>

      {/* Research Publications */}
      {publications.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-black pb-1.5">
            <h3 className="font-retro text-base sm:text-lg uppercase tracking-wide font-bold">
              Research Publications ({publications.length})
            </h3>
            <span className="font-mono text-[10px] text-neutral-600">
              /docs/publications
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {publications.map((pub, idx) => (
              <article
                key={pub.id}
                className="border border-black bg-white shadow-mac flex flex-col justify-between"
              >
                <div className="border-b border-black bg-neutral-100 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-black text-white font-mono text-[10px] font-bold">
                      PUB_0{idx + 1}
                    </span>
                    <span className="font-mono text-xs text-neutral-700 font-medium">
                      Conference Publication • {pub.date}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 border border-black bg-white font-mono text-[10px] font-semibold">
                    {pub.badgeCode}
                  </span>
                </div>

                <div className="p-4 space-y-2.5">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-black leading-snug">
                      {pub.title}
                    </h4>
                    <p className="text-xs font-medium italic text-neutral-600 mt-1">
                      {pub.venue}
                    </p>
                  </div>
                  <p className="text-sm text-neutral-800 leading-relaxed">
                    {pub.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Credentials Section Header */}
      <div className="flex items-center justify-between border-b border-black pb-1.5 pt-1">
        <h3 className="font-retro text-base sm:text-lg uppercase tracking-wide font-bold">
          Certifications &amp; Awards ({credentials.length})
        </h3>
        <span className="font-mono text-[10px] text-neutral-600">
          /certs/verified
        </span>
      </div>

      {/* Credentials Cards */}
      <div className="grid grid-cols-1 gap-4">
        {credentials.map((cred, idx) => (
          <article
            key={cred.id}
            className="border border-black bg-white shadow-mac flex flex-col justify-between"
          >
            {/* Top Bar */}
            <div className="border-b border-black bg-neutral-100 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 bg-black text-white font-mono text-[10px] font-bold">
                  CERT_0{idx + 1}
                </span>
                <span className="font-mono text-xs text-neutral-700 font-medium">
                  {cred.category}
                </span>
              </div>
              <span className="px-2 py-0.5 border border-black bg-white font-mono text-[10px] font-semibold">
                {cred.badgeCode}
              </span>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black">
                  {cred.title}
                </h3>
                <p className="text-xs font-medium text-neutral-600 mt-0.5">
                  Issued by: {cred.issuer}
                </p>
              </div>

              <p className="text-sm text-neutral-800 leading-relaxed">
                {cred.description}
              </p>

              {(cred.screenshotUrls || cred.screenshotUrl) && (
                <CRTImage
                  src={cred.screenshotUrl}
                  images={cred.screenshotUrls}
                  alt={`${cred.title} certificate or photo`}
                  caption={`${cred.badgeCode}.BMP`}
                  aspectRatio="certificate"
                />
              )}

              {cred.verifyUrl && cred.verifyLabel && (
                <div className="pt-1 flex items-center justify-end">
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mac-interactive px-3 py-1.5 border border-black bg-black text-white font-retro text-sm tracking-wide hover:bg-white hover:text-black shadow-[1px_1px_0px_#000] transition-none inline-flex items-center gap-1.5"
                  >
                    <span>{cred.verifyLabel}</span>
                    <span className="font-mono text-xs">↗</span>
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
