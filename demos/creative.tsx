namespace RuopanDemo {
  /** Illustrations of the decisions in the case studies, using fixed examples throughout. */
  export function ImageReview() {
    const t=useWords();
    const [issue,setIssue]=React.useState(1);
    const [fixed,fix]=React.useState(false);
    const [approved,approve]=React.useState(false);
    const fields=[
      [t('颜色','Color'),t('浅灰','Light gray'),t('橙色','Orange')],
      [t('充电接口','Charging port'),'USB-C','Micro USB'],
      [t('配件','Accessories'),t('含充电线','Cable included'),t('缺少充电线','Cable missing')]
    ];
    const ready=issue===3||fixed;
    const reset=(i:number)=>{setIssue(i);fix(false);approve(false);};
    return <div className="dx-stack">
      <div className="dx-options">{[t('颜色不符','Wrong color'),t('接口不符','Wrong port'),t('配件缺失','Missing cable'),t('全部一致','All correct')].map((label,i)=>
        <button type="button" key={i} onClick={()=>reset(i)} aria-pressed={issue===i}>{label}</button>)}</div>
      <div className="dx-grid">
        <Panel title={t('对照商品参数','Check specifications')}>
          <p className="dx-muted">{t('示例商品为移动电源。FLUX 试稿后，美工选定构图，Seedream 精修。','A sample power bank. A designer chose a FLUX draft for Seedream to refine.')}</p>
          <table className="dx-table"><thead><tr>{[t('检查项','Field'),t('商品参数','Spec'),t('图中所示','In the image')].map(x=><th key={x}>{x}</th>)}</tr></thead>
            <tbody>{fields.map(([name,expected,actual],i)=><tr key={i}><th scope="row">{name}</th><td>{expected}</td><td><Status tone={issue===i&&!fixed?'warn':'good'}>{issue===i&&!fixed?actual:expected}</Status></td></tr>)}</tbody></table>
        </Panel>
        <Panel title={t('局部重绘与核验','Local correction and review')}>
          <div aria-live="polite"><Status tone={ready?'good':'warn'}>{approved?t('人工核验完成','Reviewed'):ready?t('待人工核验','Ready for review'):t('发现不一致','Mismatch found')}</Status>
          <p>{approved?t('美工和运营已确认，提示词、底图和成图可保存复用。','Design and operations approved the result. The prompt, base image and final image can be reused.'):
            ready?t('颜色、接口、配件均与参数一致，交给美工和运营共同核验。','Color, port and accessories match. Design and operations review the result.'):
            t('仅重绘「'+fields[issue][0]+'」对应的区域，保留构图和其他细节。','Redraw only the affected area ('+fields[issue][0].toLowerCase()+'). Preserve the composition and other details.')}</p></div>
          <div className="dx-controls">{!ready&&<button className="dx-primary" type="button" onClick={()=>fix(true)}>{t('模拟局部重绘','Simulate local edit')}</button>}
          <button type="button" disabled={!ready||approved} onClick={()=>approve(true)}>{t('模拟双方核验通过','Simulate joint approval')}</button>
          {approved&&<button type="button" onClick={()=>reset(issue)}>{t('重新演示','Reset')}</button>}</div>
          <small>{t('这里只模拟审核流程，不实际生成图片。','This simulates the review steps without generating images.')}</small>
        </Panel>
      </div>
    </div>;
  }

  export function CharacterMemory(){
    const t=useWords();
    const [index,select]=React.useState(0);
    const choices=[
      {title:t('没有召回','Memory missed'),reply:t('“约定？我们说过什么吗？”','“A promise? What did we agree on?”'),
        check:t('关键记忆没有进入上下文。先查约定是否写入，再看检索能否召回。','The promise never reached the context. Check that it was stored, then inspect retrieval.')},
      {title:t('召回后仍出戏','Retrieved but out of character'),reply:t('“尊敬的顾客，已为您查询到周六到店的预约。”','“Dear customer, your visit on Saturday has been confirmed.”'),
        check:t('约定已经召回，但角色把朋友当成了顾客。检查角色卡里的关系状态和 System Prompt 的口吻约束。','The promise was retrieved, but the character treated a friend as a customer. Check the relationship in the character card and the tone in the system prompt.')},
      {title:t('符合人设','In character'),reply:t('“记得。周六，旧书店。我会给你留个靠窗的位置。”','“Saturday at the old bookshop. I’ll save you a seat by the window.”'),
        check:t('回复记住了时间和地点，也符合角色与用户的关系。','The reply recalls the time and place in a tone appropriate for a friend.')}
    ];
    return <div className="dx-stack"><div className="dx-options">{choices.map((item,i)=><button key={i} type="button" aria-pressed={i===index} onClick={()=>select(i)}>{item.title}</button>)}</div>
      <div className="dx-grid"><Panel title={t('角色卡与当轮记忆','Character card and context')}>
        <p>{t('阿岑，旧书店的店员。你们是老朋友，他说话简短，语气亲切。','Cen works at an old bookshop. He is a longtime friend who speaks briefly and warmly.')}</p>
        <p className="dx-muted">{t('历史剧情 · 你们约好周六在旧书店见面。','History · You agreed to meet at the bookshop on Saturday.')}</p>
        <Status tone={index?'good':'warn'}>{index?t('已召回这段约定','Promise retrieved'):t('未召回这段约定','Promise missing')}</Status>
      </Panel><Panel title={t('对话与排查','Dialogue and diagnosis')}>
        <p>{t('你问他，“还记得我们的约定吗？”','You ask, “Remember our promise?”')}</p>
        <div aria-live="polite"><p><strong>{choices[index].reply}</strong></p><div className={'dx-callout '+(index===2?'dx-good':'dx-warn')}>{choices[index].check}</div></div>
        <small>{t('对话为虚构示例，用于展示 OOC 排查。','Fictional dialogue illustrating how to diagnose character drift.')}</small>
      </Panel></div>
    </div>;
  }

  export function StoryPacing(){
    const t=useWords();
    const [index,choose]=React.useState(2);
    const beats=[
      [t('铺垫','Setup'),t('信封没有邮戳。她把它翻过来，背面的火漆上压着一枚小小的月牙。','There was no postmark. She turned the envelope over. A tiny crescent moon was pressed into the wax.'),t('多给一个线索，先不解释。','Introduce a clue without explaining it.')],
      [t('冲突','Conflict'),t('她刚摸到封口，哥哥一把按住了她的手。“这封信，你答应过我不拆的。”','Her brother stopped her hand at the seal. “You promised me you would never open that.”'),t('让另一个人物阻止她。','Bring in someone who wants to stop her.')],
      [t('反转','Twist'),t('她拆开信，只读了第一行就愣住了。那是她自己的笔迹，落款却是明天。','She broke the seal and froze at the first line. The handwriting was hers. The date was tomorrow.'),t('揭开一个与预期相反的事实。','Reveal a fact that upends expectations.')],
      [t('高潮','Climax'),t('她撕开信封，冲到站台边，举起信纸大喊：“停车！他还活着！”','She tore it open, ran to the edge of the platform and waved the page. “Stop the train! He’s alive!”'),t('把情绪推到最高点，让人物立刻行动。','Push the character to act at the emotional peak.')],
      [t('留白','Pause'),t('她的手停在封口，直到末班车开走。那封信，她没拆。','Her hand rested on the seal until the last train pulled away. The envelope remained closed.'),t('停在答案揭晓之前。','Stop before revealing the answer.')]
    ];
    return <div className="dx-stack">
      <Panel title={t('同一段上文','The same opening')}><p>{t('末班车进站时，她收到了一封没有寄件人姓名的信。','As the last train pulled in, she received a letter with no sender’s name.')}</p>
      <div className="dx-options">{beats.map(([label],i)=><button aria-pressed={index===i} key={i} type="button" onClick={()=>choose(i)}>{label}</button>)}</div></Panel>
      <Panel title={t('续写示例','Example continuation')}><div aria-live="polite"><p>{beats[index][1]}</p>
        <div className="dx-callout dx-good"><strong>{beats[index][0]} · </strong>{beats[index][2]}</div></div>
        <small>{t('五段预写示例只展示节奏差异，未调用线上模型。','These five prewritten examples illustrate pacing. No live model is used.')}</small>
      </Panel>
    </div>;
  }
}
