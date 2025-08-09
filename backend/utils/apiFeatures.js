const convertOperators = require("../utils/extraFunctions")

class ApiFeatures{
    
    constructor(query,reqQuery){
        this.query=query;
        this.reqQuery=reqQuery
    }

    filter(){
        const excludeFields = ["sort", "page", "fields", "limit"];
        let queryObj = { ...this.reqQuery };
        excludeFields.forEach((item) => {
        delete queryObj[item];
        });

        console.log(this.reqQuery);
        const obj = convertOperators(queryObj);
        console.log(obj);
        console.log(queryObj);
        this.query = this.query.find(obj);
        
        return this;
    }

    sort(){
        if (this.reqQuery.sort) {
         this.query.sort(`${this.reqQuery.sort}`);
        console.log(this.reqQuery.sort);
        } else {
        this.query.sort("-createdAt");
        }

        return this;
    }

    limitFields(){
        if(this.reqQuery.fields){
            let fields = this.reqQuery.fields.split(',').join(' ');
            const fd=JSON.stringify(fields)
            console.log(fd)
            this.query.select(fd);
        }else{
            this.query.select("-__v");
        }

        return this;
    }

    paginate(){
        const page = 1*this.reqQuery.page||1;
        const limit= 1*this.reqQuery.limit||10;

        const skip= (page-1)*limit;

        this.query=this.query.skip(skip).limit(limit);

        // if(req.query.page){
        //     const movieCount = await Movie.countDocuments();
        //     if(skip>=movieCount){
        //         throw new Error("This page is not found")
        //     }
        // }

        return this;
    }



}
module.exports=ApiFeatures;