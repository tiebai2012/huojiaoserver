/**
 * 整合包下载 —— 提取码校验配置
 *
 * 这里只保存提取码的 PBKDF2 哈希，不保存明文。
 * 换提取码时：用下方写法的同一套参数重新生成 hash 后替换即可。
 *
 * 生成方法（浏览器控制台运行）：
 *   crypto.subtle.deriveBits(
 *     { name: 'PBKDF2', salt: new TextEncoder().encode(HUOJIAO_DOWNLOAD.salt), iterations: HUOJIAO_DOWNLOAD.iterations, hash: 'SHA-256' },
 *     await crypto.subtle.importKey('raw', new TextEncoder().encode('新的提取码'), { name: 'PBKDF2' }, false, ['deriveBits']),
 *     256
 *   ).then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')));
 */
window.HUOJIAO_DOWNLOAD = {
    salt: 'huojia-mtr-download-2026',
    iterations: 200000,
    // PBKDF2-SHA256(提取码, salt, iterations)
    hash: '2ddea9e4235221bee699305844fbd9bba48673f3f2f0f994f454df4e5155171f'
};
