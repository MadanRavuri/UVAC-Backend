import{c as t,q as a}from"../main-CvAitkEy.js";import{f as o}from"./vendor-WsTjT3OT.js";
/**
 * @license lucide-react v0.320.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=t("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);function n(){return o({mutationFn:async t=>{try{const a=await fetch("http://localhost:3000/api/contact",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},credentials:"include",body:JSON.stringify(t)});if(!a.ok){const t=await a.text();throw new Error(`Failed to submit form (Status: ${a.status}): ${t}`)}return await a.json()}catch(a){throw a}},onSuccess:()=>{a.invalidateQueries({queryKey:["/api/dashboard/inquiries"]})}})}export{i as P,n as u};
