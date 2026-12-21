// Scheduling uses original pair keys so the same word in two lessons counts once.
globalThis.Planner = {
  queue(keys, records, size, now, random = Math.random) {
    const seen = new Set(),
      due = [],
      difficult = [],
      fresh = [],
      later = [];
    keys.forEach((key, index) => {
      if (seen.has(key)) return;
      seen.add(key);
      const entry = records[key];
      if (!entry) fresh.push(index);
      else if (entry.due <= now) due.push(index);
      else if (entry.hard) difficult.push(index);
      else later.push(index);
    });
    const deadline = (i) => records[keys[i]].due;
    due.sort((a, b) => deadline(a) - deadline(b));
    difficult.sort((a, b) => deadline(a) - deadline(b));
    later.sort((a, b) => deadline(a) - deadline(b));
    for (let i = fresh.length - 1; random && i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
    }
    return {
      due: due.length,
      fresh: fresh.length,
      indices: [...due, ...difficult, ...fresh, ...later].slice(0, size),
    };
  },
  retry(indices, pos) {
    const index = indices[pos];
    if (
      pos + 3 < indices.length &&
      indices.indexOf(index) === pos &&
      indices.lastIndexOf(index) === pos
    ) {
      // Keep the session length fixed. The displaced unseen card stays eligible tomorrow.
      indices.splice(pos + 3, 0, index);
      indices.pop();
    }
  },
};
