module.exports = {
	HOST: 'ep-late-heart-afd3opbz-pooler.c-2.us-west-2.aws.neon.tech',
	USER: 'neondb_owner',
	PASSWORD: 'npg_YDynsmok46xV',
	DB: 'neondb',
	dialect: 'postgres',
	pool: {
		max: 5,
		min: 0,
		acquire: 30000,
		idle: 10000
	},
};