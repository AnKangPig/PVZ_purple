(()=>{

	const {Sprite,Container,Rectangle} = PIXI;

	
	core.gamescreen=function(){
        
		const layer=new Container({width:800,height:600});
		core.app.stage.addChild(layer);
		const tl = gsap.timeline();
		core.timelines.push(tl);

        let sf=core.animate("sunflower",layer,{
			listMode:'blacklist',
			list:["anim_blink"],
			frameRange:[5,29]
		});
        sf.repeat=-1;sf.play();
        core.set(sf.cr,{
            zIndex:3,
            position:[300,300]
        });
        /*for(let i=0;i<500;i++){
            let aa=core.animate("sunflower",layer,{
                listMode:'blacklist',
                list:["anim_blink"],
                frameRange:[5,29]
            });
            core.set(aa.cr,{
                zIndex:3,
                position:[300,300]
            });
        }*/
        let sfb=core.animate("sunflower",sf.get("anim_idle"),{
			listMode:'whitelist',
			list:["anim_blink"],
			frameRange:[1,5]
        });
        core.set(sfb.cr,{
            zIndex:4,
            pos:[-18,-22],
            scale:1.25
        });
        let sfbtl=gsap.timeline({repeat:-1});
        sfbtl.timeScale(gsap.utils.random(0.6,1.4));
        sfbtl.add(()=>{
            sfb.play();
            sfbtl.timeScale(gsap.utils.random(0.6,1.4));
        },5);

        
        let wn=core.animate("wnut",layer);
        wn.cr.zIndex=3;wn.repeat=-1;wn.play();
        wn.cr.position.set(500,300);
        let wnb=core.animate("wnblink",wn.get("anim_face"));
        wnb.cr.zIndex=4;wnb.cr.position.set(2,1);
        let wnbtwicetl=gsap.timeline({paused:true});
        wnbtwicetl.add(()=>{wnb.play();},0.333);
        wnbtwicetl.add(()=>{wnb.play();},0.666);
        let wnbthricetl=gsap.timeline({paused:true});
        wnbthricetl.add(()=>{wnb.play();},0.333);
        wnbthricetl.add(()=>{wnb.play();},0.666);
        wnbthricetl.add(()=>{wnb.play();},1);
        let wnt=core.animate("wntwitch",wn.get("anim_face"));
        wnt.cr.zIndex=4;wnt.cr.position.set(2,7);
        //window.aaa=[wnb,wnbtwicetl,wnbthricetl,wnt]
        const wnbf=()=>{
            let ra=Math.floor((Math.random()*3));
            switch(ra){
                case 0:wnbtwicetl.restart();return;
                case 1:wnbthricetl.restart();return;
                case 2:wnt.play();return;
            }
        };

        let wntl=gsap.timeline({repeat:-1});
        wntl.timeScale(gsap.utils.random(0.6,1.4));
        wntl.add(()=>{
            wnbf();
            sfbtl.timeScale(gsap.utils.random(0.6,1.4));
        },12);


    }

})();

