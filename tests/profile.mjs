import assert from "node:assert/strict"
const base = process.env.BASE_URL || "http://localhost:3000"
for(const path of ["/about","/experience","/","/mobile.html"]){
 const res = await fetch(base+path)
 assert.equal(res.status,200)
 const html = (await res.text()).split("</body>")[0].split("<script>self.")[0]
 if(path==="/about") assert.match(html,/BAMS \| MS \(Prasooti Tantra Evam Stree Roga\)<\/p>\s*<p>Registration No\. <strong>38088<\/strong>/)
 else if(path==="/mobile.html") assert.match(html,/iframe.*src="\/"/)
 else assert.match(html,/December 2024 – Present.{0,200}Sanjeevini Heart and Multi Speciality Hospital/)
 console.log(path,"OK")
}
