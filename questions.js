// Sample content. Add your own original lessons and questions here.
const LESSONS=[
["Math","Linear equations","Do the same operation to both sides until x is alone. 3x + 7 = 22 → 3x = 15 → x = 5."],
["Math","Percentages","A 15% discount keeps 85%, so multiply by 0.85. A 15% increase multiplies by 1.15."],
["ELA","Transitions","Name the relationship between the sentences first (contrast, cause, example), then pick the word."],
["ELA","Subject-verb agreement","Find the true subject and ignore the phrases between it and the verb."]];
const Q=(s,t,q,c,a,w)=>({s,t,q,choices:c,answer:a,why:w});
const QUESTIONS=[
Q("Math","Algebra","If 3x + 7 = 22, what is x?",["3","5","7","15"],1,"3x = 15, so x = 5."),
Q("Math","Algebra","What is the positive solution of x² − x − 12 = 0?",["3","4","6","12"],1,"(x − 4)(x + 3) = 0."),
Q("Math","Percentages","A $40 shirt is discounted 15%. What is the sale price?",["$25","$34","$36","$46"],1,"40 × 0.85 = 34."),
Q("Math","Percentages","A price of 80 rises 25%. What is the new price?",["85","100","105","120"],1,"80 × 1.25 = 100."),
Q("ELA","Grammar","The samples ___ stored at −20 °C.",["was","is","were","has been"],2,"“Samples” is plural."),
Q("ELA","Transitions","Maya practiced daily; ___, her speed improved.",["however","consequently","for instance","instead"],1,"The second clause is a result."),
Q("ELA","Vocabulary","The report was ___: it covered every detail.",["vague","thorough","hasty","hostile"],1,"Covering every detail means thorough."),
Q("Math","Algebra","If 2(x − 3) = 10, what is x?",["2","5","8","13"],2,"x − 3 = 5, so x = 8."),
Q("Math","Percentages","What is 30% of 90?",["3","27","30","60"],1,"0.30 × 90 = 27."),
Q("ELA","Grammar","Each of the players ___ a uniform.",["have","has","are having","were having"],1,"“Each” is singular."),
Q("ELA","Transitions","The trail is short; ___, it is very steep.",["therefore","however","for example","similarly"],1,"The two ideas contrast."),
Q("ELA","Vocabulary","Her ___ notes were only two lines long.",["concise","lengthy","ornate","endless"],0,"Concise means brief.")];
// [claimed rule, left side, right side]
const RULES=[
["√(a² + b²) = a + b",(a,b)=>Math.sqrt(a*a+b*b),(a,b)=>a+b],
["(a + b)² = a² + b²",(a,b)=>(a+b)**2,(a,b)=>a*a+b*b],
["1/(a + b) = 1/a + 1/b",(a,b)=>1/(a+b),(a,b)=>1/a+1/b],
["Up a% then down a% returns to b",(a,b)=>b*(1+a/100)*(1-a/100),(a,b)=>b]];
const PASSAGE={text:"Urban gardens are often praised for supplying food. Yet in one city survey, most plots produced little, while gardeners reported knowing far more of their neighbors after joining.",
q:"Which choice best states the main idea?",choices:["Urban gardens solve food shortages.","The gardens’ social value may exceed their food value.","Surveys of gardens are unreliable."],answer:1};
