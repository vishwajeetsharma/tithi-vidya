"use client";

import { useRef, useState } from "react";

import { RssIcon } from "@/components/Icons";

import s from "./blog.module.css";

/** How long the popup takes to close; it opens in 0.2 s (see .followDialog in blog.module.css). */
const CLOSE_MS = 150;

/** Feed readers' own logos, filled, in their own colours. Shapes from Simple Icons (CC0). */
const FEEDLY = "M13.85995 1.98852a2.60906 2.60906 0 00-3.72608 0L.76766 11.52674a2.72906 2.72906 0 000 3.79508l6.68415 6.80816a2.61806 2.61806 0 001.74004.66401h5.61313a2.61606 2.61606 0 001.87204-.79101l6.55415-6.67516a2.72606 2.72606 0 000-3.79508l-9.37021-9.54422zm-.26 17.4224l-.93502.95002a.372.372 0 01-.268.114h-.80003a.376.376 0 01-.247-.096l-.95402-.97002a.39.39 0 010-.54201l1.33703-1.36003a.37.37 0 01.531 0l1.33704 1.36103a.389.389 0 010 .543zm0-5.71113l-3.73709 3.80808a.374.374 0 01-.268.111h-.79902a.376.376 0 01-.25-.093l-.95103-.97002a.391.391 0 010-.54401l4.1391-4.2141a.372.372 0 01.531 0l1.33704 1.36204a.386.386 0 010 .54zm0-5.70713L7.0598 14.6528a.372.372 0 01-.268.113h-.80002a.373.373 0 01-.24901-.094l-.95302-.97202a.388.388 0 010-.54001L11.7329 6.0896a.372.372 0 01.531 0l1.33704 1.36004a.389.389 0 010 .543z";
const INOREADER = "M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0m3.6 4.8a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2";

function Logo({ path, color }: { path: string; color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/** Ways to follow the blog in a feed reader, in a popup. Opening feed.xml itself only shows code in most browsers. */
export function FollowFeed({ feed }: { feed: string }) {
  const [copied, setCopied] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const encoded = encodeURIComponent(feed);

  function open() {
    setClosing(false);
    dialog.current?.showModal();
  }

  /** Plays the closing animation, then closes the popup. Without motion it closes at once. */
  function close() {
    const d = dialog.current;
    if (!d?.open || closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      d.close();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      d.close();
      setClosing(false);
    }, CLOSE_MS);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(feed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this address into your feed reader:", feed);
    }
  }

  return (
    <div className={s.follow}>
      <button type="button" className={`btn btnGhost ${s.followButton}`} aria-haspopup="dialog" onClick={open}>
        <RssIcon />
        <span>
          <span className={s.longLabel}>Follow with </span>RSS
        </span>
      </button>
      <dialog
        ref={dialog}
        className={`${s.followDialog} ${closing ? s.followClosing : ""}`}
        aria-labelledby="follow-title"
        onCancel={(event) => {
          // Escape: animate out instead of vanishing.
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          // A click outside the panel lands on the dialog itself (its backdrop).
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className={s.followPanel}>
          <div className={s.followHead}>
            <h2 id="follow-title">
              <RssIcon /> Follow with RSS
            </h2>
            <button type="button" className={s.followClose} aria-label="Close" onClick={close}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p>Get new articles in your feed reader. Copy this address into it, or pick a reader.</p>
          <div className={s.followCopy}>
            <input className={s.field} value={feed} readOnly aria-label="Feed address" onFocus={(event) => event.currentTarget.select()} />
            <button type="button" className="btn btnPrimary" onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
            <span className="visuallyHidden" role="status">
              {copied ? "Feed address copied" : ""}
            </span>
          </div>
          <ul className={s.followReaders} aria-label="Feed readers">
            <li>
              <a href={`https://feedly.com/i/subscription/feed%2F${encoded}`} target="_blank" rel="noopener noreferrer">
                <Logo path={FEEDLY} color="#2BB24C" />
                Feedly
              </a>
            </li>
            <li>
              <a href={`https://www.inoreader.com/?add_feed=${encoded}`} target="_blank" rel="noopener noreferrer">
                <Logo path={INOREADER} color="#1875F3" />
                Inoreader
              </a>
            </li>
            <li>
              <a href={`feed:${feed}`}>
                <RssIcon />
                Open in my reader app
              </a>
            </li>
          </ul>
        </div>
      </dialog>
    </div>
  );
}
