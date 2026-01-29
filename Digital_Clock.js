function updateclock()
{
    let now = new Date();
    let dname = now.getDay(),mo=now.getMonth(),dnum=now.getDate(),yr=now.getFullYear(),hou=now.getHours(),min=now.getMinutes(),sec=now.getSeconds(),pe="AM";


    if(hou==0)
    {
        hou=12;
    }
    if(hou>12)
    {
        hou=hou-12;
        pe="PM";
    }

    Number.prototype.pad=function(Digits){
        for(let n=this.toString(); n.length<Digits; n=0+n);
        return n;
    }


    let months=["january","februry","March","April","May","June","July","Augest","September","October","November","December"];
    let week=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let ids=["Day name","Month","Daynum","Year","Hour","Minutes","Second","Period"]
    let Values=[week[dname],months[mo],dnum,yr,hou,min,sec,pe];
    
    for(let i=0;i<ids.length;i++ )
    {
        document.getElementById(ids[i]).firstChild.nodeValue = Values[i];
    }

}
function Clock(){
    updateclock();
    window.setInterval("updateclock()",1)

}