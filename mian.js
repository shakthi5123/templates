import { identityBlock } from "@/blocks/identityBlock"
import { contactBlock } from "@/blocks/contactBlock"
import { socialBlock } from "@/blocks/socialBlock"

const startupMagic = (data = {}) => `
<table cellpadding="0" cellspacing="0" width="100%" style="font-family:Arial, sans-serif;">
<tr>
<td align="center">


<table cellpadding="0" cellspacing="0" width="100%" style="
  max-width:760px;
  border-radius:10px;
  border:1px solid #e5e7eb;
  overflow:hidden;
">

<tr>


<td style="
  width:40%;
  background:#1f2937;
  color:#ffffff;
  padding:18px;
  vertical-align:middle;
  text-align:center;
">


  ${data.logo ? `
    <div style="margin-bottom:10px; text-align:left;">
      <img 
        src="${data.logo}" 
        width="40"
        style="object-fit:contain;"
      />
    </div>
  ` : ""}


  ${data.image ? `
    <div style="
      display:inline-block;
      border:3px solid #f97316;
      padding:4px;
      border-radius:6px;
      margin:10px 0;
    ">
      <img 
        src="${data.image}" 
        width="90"
        height="90"
        style="
          object-fit:cover;
          display:block;
        "
      />
    </div>
  ` : ""}


  <div style="margin-top:10px;">
    ${socialBlock(data)}
  </div>

</td>


<td style="
  width:60%;
  background:#ffffff;
  padding:18px;
  vertical-align:middle;
">


  <div style="margin-bottom:8px;">
    ${identityBlock(data, {
      nameSize: "20px",
      nameWeight: "700",
      nameColor: "#1f2937",
      titleSize: "13px",
      titleColor: "#f97316"
    })}
  </div>


  <div style="
    font-size:13px;
    color:#444;
    line-height:1.9;
  ">
    ${contactBlock(data)}
  </div>

</td>

</tr>


<tr>
<td colspan="2" style="height:6px;background:#f97316;"></td>
</tr>

</table>

</td>
</tr>
</table>
`

export default startupMagic