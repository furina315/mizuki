<style>
  .about-wrap {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin: 0 auto;
  }
  .about-header {
    text-align: center;
    margin-bottom: 1.5rem;
  }
  .about-avatar {
    display: block;
    margin: 0 auto 1rem;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    object-fit: cover;
  }
  .about-grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
  }
  .about-card {
    background: rgba(125, 125, 125, 0.06);
    border: 1px solid rgba(125, 125, 125, 0.15);
    border-radius: 12px;
    padding: 20px;
    box-sizing: border-box;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }
  .about-card:hover {
    border-color: rgba(125, 125, 125, 0.3);
  }
  .about-label {
    font-size: 0.8rem;
    color: #888;
    display: block;
  }
  .about-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 10px;
  }
  .about-tag {
    background: rgba(53, 126, 245, 0.12);
    color: #357ef5;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 0.85rem;
    font-weight: 500;
  }
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .stat-item {
    background: rgba(125, 125, 125, 0.06);
    border: 1px solid rgba(125, 125, 125, 0.15);
    border-radius: 10px;
    padding: 12px 6px;
    text-align: center;
  }
  .anime-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 14px;
    margin-top: 14px;
  }
  .anime-card {
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    border-radius: 10px;
    overflow: hidden;
    background: rgba(125, 125, 125, 0.06);
    border: 1px solid rgba(125, 125, 125, 0.12);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .anime-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  }
  .anime-card img {
    width: 100%;
    aspect-ratio: 3/4;
    object-fit: cover;
    display: block;
    margin: 0;
  }
  .anime-title {
    padding: 8px 6px;
    font-size: 0.82rem;
    font-weight: 500;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>

<div class="about-wrap">
  <div class="about-header">
    <img src="/assets/home/home.webp" alt="星野汐" class="about-avatar" />
    <h1 style="margin: 0.2rem 0; font-size: 1.8rem;">关于我</h1>
    <p style="color: #888; font-size: 0.95rem; margin: 0;">知不足而奋进，望远山而前行。✨</p>
  </div>

  <div class="about-grid-2">
    <div class="about-card">
      <span class="about-label">你好，很高兴认识你 👋</span>
      <h2 style="margin: 8px 0 4px; font-size: 1.4rem;">我叫 星野汐</h2>
      <p style="color: #666; margin: 0; font-size: 0.95rem;">是一名 学生、独立开发者、博主</p>
    </div>
    <div class="about-card">
      <span class="about-label">追求</span>
      <h3 style="margin: 8px 0; font-size: 1.2rem;">源于 热爱而去 感受</h3>
      <div class="about-tags">
        <span class="about-tag">学习</span>
        <span class="about-tag">生活</span>
        <span class="about-tag">程序</span>
        <span class="about-tag">体验</span>
      </div>
    </div>
  </div>

  <div class="about-grid-2">
    <div class="about-card">
      <span class="about-label">生涯</span>
      <h3 style="margin: 8px 0 12px; font-size: 1.2rem;">无限进步</h3>
      <ul style="list-style: none; padding-left: 0; margin: 0; line-height: 1.8; font-size: 0.9rem;">
        <li>🔹 县第二中学</li>
        <li>🔹 县第一中学</li>
        <li>🔹 暂无哦</li>
      </ul>
    </div>
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div class="about-card" style="padding: 16px;">
        <span class="about-label">我现在住在</span>
        <h3 style="margin: 4px 0 0; font-size: 1.15rem;">中国，赣州市</h3>
      </div>
      <div class="stat-grid">
        <div class="stat-item">
          <span class="about-label">生于</span>
          <strong style="font-size: 1.05rem;">2010</strong>
        </div>
        <div class="stat-item">
          <span class="about-label">当前状态</span>
          <strong style="font-size: 1.05rem;">学习中</strong>
        </div>
        <div class="stat-item">
          <span class="about-label">目前阶段</span>
          <strong style="font-size: 1.05rem;">高一 👨‍🎓</strong>
        </div>
      </div>
    </div>
  </div>

  <div class="about-grid-2">
    <div class="about-card">
      <span class="about-label">性格人格</span>
      <h3 style="margin: 8px 0 4px; font-size: 1.2rem;">指挥官 <span style="color: #a855f7;">ENTJ-A</span></h3>
      <a href="https://www.16personalities.com/ch/entj-%E4%BA%BA%E6%A0%BC" target="_blank" rel="noopener noreferrer" style="font-size: 0.85rem; color: #357ef5; text-decoration: none;">在 16personalities 了解更多关于 指挥官 →</a>
    </div>
    <div class="about-card">
      <span class="about-label">关注偏好</span>
      <h3 style="margin: 8px 0 4px; font-size: 1.2rem;">数码科技</h3>
      <p style="color: #666; margin: 0; font-size: 0.9rem;">手机、电脑软硬件</p>
    </div>
  </div>

  <div class="about-card">
    <span class="about-label">爱好番剧</span>
    <h3 style="margin: 8px 0 0; font-size: 1.2rem;">追番</h3>
    <div class="anime-grid">
      <a href="https://bgm.tv/subject/363957" target="_blank" rel="noopener noreferrer" class="anime-card">
        <img src="https://image.xd520.us.kg/file/1754130252018_363957.jpg" alt="夏日口袋" loading="lazy" decoding="async" />
        <span class="anime-title">夏日口袋</span>
      </a>
      <a href="https://bgm.tv/subject/328609" target="_blank" rel="noopener noreferrer" class="anime-card">
        <img src="https://image.xd520.us.kg/file/1754194133685_328609.jpg" alt="孤独摇滚！" loading="lazy" decoding="async" />
        <span class="anime-title">孤独摇滚！</span>
      </a>
      <a href="https://bgm.tv/subject/292970" target="_blank" rel="noopener noreferrer" class="anime-card">
        <img src="https://image.xd520.us.kg/file/1754194131270_292970.jpg" alt="魔女之旅" loading="lazy" decoding="async" />
        <span class="anime-title">魔女之旅</span>
      </a>
      <a href="https://bgm.tv/subject/464376" target="_blank" rel="noopener noreferrer" class="anime-card">
        <img src="https://image.xd520.us.kg/file/1754384221008_464376.jpg" alt="败犬女主太多了！" loading="lazy" decoding="async" />
        <span class="anime-title">败犬女主太多了！</span>
      </a>
      <a href="https://bgm.tv/subject/397604" target="_blank" rel="noopener noreferrer" class="anime-card">
        <img src="https://image.xd520.us.kg/file/1754384218942_397604.jpg" alt="亚托莉 -我挚爱的时光" loading="lazy" decoding="async" />
        <span class="anime-title">亚托莉 -我挚爱的时光</span>
      </a>
    </div>
  </div>
</div>
