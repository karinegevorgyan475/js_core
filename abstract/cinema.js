class Cinema {
    constructor(name){
        this.name = name;
        this.sessions = [];
    }

    addSession (new_session){
        for(let i = 0; i < this.sessions.length; ++i){
            if (this.sessions[i] === new_session){
                return "refused"; 
            }
        }
        this.sessions.push(new_session);
        return "success";
    }

    find_session (movie_title){
        let session_arr = [];
        for (let i = 0; i < this.sessions.length; ++i){
            if (this.sessions[i].getTitle() === movie_title){
                 session_arr.push(this.sessions[i]);
            }
        }
        if (session_arr.length > 0 ){
            return session_arr.length 
        }
        else{
        return "no sessions with this movie";
        }
    }

    allRevenue (){
        let count = 0;
        for (let i = 0; i < this.sessions.length; ++i){
            count += this.sessions[i].Revenue();
        }
        return count;
    }

    most_popular (){
        let most_pop = this.sessions[0];
        for(let i = 0 ; i < this.sessions.length; ++i){
            if ( this.sessions[i].occupiedSeats() > most_pop){
                most_pop = this.sessions[i];
            }
        }
        return most_pop.getTitle();
    
    }
}
  
class Session{
    #title
    #price
    #seats  = [];
        constructor(title,price,len){
             if (!Number.isInteger(len) || len <= 0 ||
        !Number.isFinite(price) || price < 0) {
        throw new Error("Seats must be a positive integer");
    }

        this.#title = title;
        this.#price = price;
        this.#seats = new Array(len).fill(null);
    }
    
    exist (seat_number){
    if (!Number.isFinite(seat_number) || (seat_number >= this.#seats.length || seat_number < 1) || !Number.isInteger(seat_number)){
            return false;
         };
         return true;
    }

    getTitle(){
        return this.#title;
    }

    booking(customer, seat_number){
        if (!(this.exist(seat_number))){
            return false;
        }


         if (this.#seats[seat_number - 1] === null){
        this.#seats[seat_number - 1] = customer;
        return true;
        }

         return false;

    }

    canceling (seat_number){

        if (!(this.exist(seat_number))){
            return false;
        };

        if (this.#seats[seat_number - 1] === null || seat_number >= this.#seats.length){
           return false;
            }
        this.#seats [seat_number - 1] = null;
        return true;
    }

    whoSits (seat_number){
        if (!(this.exist(seat_number))){
            return false;
        };
        if (seat_number !== null){
        return this.#seats[seat_number - 1];
        }
        return false;
    }

    listOfFreeSeats (){
        const list = [];
        for (let i = 0 ; i < this.#seats.length ; ++i){
            if (this.#seats[i] === null);
            list.push(i + 1);
        }
        return list;
    }

    occupiedSeats(){
          let count  = 0;
    for (let i = 0 ; i < this.#seats.length ; ++i){
        if (this.#seats[i] !== null){
            ++count;
        }
    }
    return count;
}

//Occupancy: the percent of taken seats, rounded to a whole number.
occupancy_percent(){
    let count = this.occupiedSeats();
    let percent = (count * 100)/this.#seats.length; 
    return percent;
}

Revenue (){
   let count = this.occupiedSeats();
    let revenue = this.#price * count;
    return revenue;
}
}
let Azgayin = new Cinema("Netflix");
let session_1 = new Session("Pepo",2500,10);
Azgayin.addSession(session_1);
console.log(session_1.booking("Ani",1));
console.log(session_1.booking("Aram",2));
//Lilit tries to book seat 2, then seat 11, then seat 0.
console.log(session_1.booking("Lilit",2));
console.log(session_1.booking("Lilit",11));
console.log(session_1.booking("Lilit",0));
console.log(session_1.booking("Lilit",3));
//Who sits on seat 2? Who sits on seat 5?
console.log(session_1.whoSits(2));
console.log(session_1.whoSits(5));
//Show the free seats and the occupancy.
console.log(session_1.listOfFreeSeats(),session_1.occupancy_percent());
console.log(session_1.Revenue());
console.log(session_1.canceling(2));
console.log(session_1.canceling(2));
console.log(session_1.listOfFreeSeats(),session_1.occupancy_percent());
console.log(session_1.Revenue());
console.log(session_1.whoSits(2));

//Create a second "Pepo" session: price 3000, 5 seats. Davit books seats 1, 2 and 3.
let session_2 = new Session("Pepo",3000,5);
console.log(session_2 .booking("Davit",1));
console.log(session_2 .booking("Davit",2));
console.log(session_2 .booking("Davit",3));

//Create the cinema "City Cinema". Add the first session, the second session, then the first session again.
let City_Cinema = new Cinema("City Cinema");
console.log(City_Cinema.addSession(session_1));
console.log(City_Cinema.addSession(session_2 ));
console.log(City_Cinema.addSession(session_1));
console.log(City_Cinema.find_session("Pepo"),"sessions");
console.log(City_Cinema.allRevenue());
console.log(City_Cinema.most_popular())
//let session_3 = new Session("Monte",4000,0);
//Print Object.keys() of the first session.
console.log(Object.keys(session_1));




















